
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Chat } from '@google/genai';
import { ChatMessage, ChatSession, Attachment } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { createChat, sendMessageToChat, generateImage, editImage, uploadFileToGemini } from '../../services/geminiService';
import { getBlob, setBlob } from '../../services/dbService';
import { v4 as uuidv4 } from 'uuid';
import { Send, Loader2, Paperclip, Search, PlusCircle, Trash2, Download, Edit3, X, MessageSquare, Sparkles, Square, RotateCcw, Zap, Brain, PlayCircle, Video, CloudUpload } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Lightbox from '../Lightbox';
import { GenerateContentResponse } from '@google/genai';

// Helper to determine MIME type based on extension if file.type is missing or generic
const getMimeType = (file: File): string => {
    // If browser detects a valid specific type, use it.
    // Note: We check against 'application/octet-stream' which is the fallback for unknown types.
    if (file.type && file.type !== 'application/octet-stream') {
        return file.type;
    }

    const ext = file.name.split('.').pop()?.toLowerCase();

    // Explicit mapping for supported Gemini API types
    switch (ext) {
        // Video
        case 'mp4': return 'video/mp4';
        case 'mov': return 'video/quicktime';
        case 'webm': return 'video/webm';
        case 'avi': return 'video/x-msvideo';
        case 'wmv': return 'video/x-ms-wmv';
        case 'mpg': case 'mpeg': return 'video/mpeg';
        case 'flv': return 'video/x-flv';
        case '3gp': return 'video/3gpp';

        // Image
        case 'png': return 'image/png';
        case 'jpg': case 'jpeg': return 'image/jpeg';
        case 'webp': return 'image/webp';
        case 'heic': return 'image/heic';
        case 'heif': return 'image/heif';

        // Audio
        case 'mp3': return 'audio/mp3';
        case 'wav': return 'audio/wav';
        case 'aac': return 'audio/aac';
        case 'flac': return 'audio/flac';
        case 'ogg': return 'audio/ogg';
        case 'aiff': return 'audio/aiff';

        // Documents / Text
        case 'pdf': return 'application/pdf';
        case 'txt': return 'text/plain';
        case 'md': return 'text/markdown';
        case 'csv': return 'text/csv';
        case 'json': return 'application/json';
        case 'js': return 'text/javascript';
        case 'ts': return 'text/x-typescript';
        case 'py': return 'text/x-python';
        case 'html': return 'text/html';
        case 'xml': return 'text/xml';
        case 'rtf': return 'text/rtf';

        default: return 'application/octet-stream';
    }
}

const PromptLab: React.FC = () => {
    const [sessions, setSessions] = useLocalStorage<ChatSession[]>('chatSessions', []);
    const [activeSessionId, setActiveSessionId] = useLocalStorage<string | null>('activeChatSessionId', null);
    const [chat, setChat] = useState<Chat | null>(null);
    const [userInput, setUserInput] = useState('');
    const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingState, setLoadingState] = useState<string>(''); // For upload progress feedback
    const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
    const [editingSessionName, setEditingSessionName] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const [inputMode, setInputMode] = useState<'chat' | 'image'>('chat');
    const [aspectRatio, setAspectRatio] = useState('1:1');
    const [generatedImageUrls, setGeneratedImageUrls] = useState<Record<string, string>>({});
    const [attachmentUrls, setAttachmentUrls] = useState<Record<string, string>>({});
    const [lightboxData, setLightboxData] = useState<{ url: string, type: string } | null>(null);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const dropzoneRef = useRef<HTMLDivElement>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const activeSession = sessions.find(s => s.id === activeSessionId);

    useEffect(() => {
        if (sessions.length === 0) {
            createNewSession();
        } else if (!activeSessionId || !sessions.find(s => s.id === activeSessionId)) {
            setActiveSessionId(sessions[0]?.id || null);
        }
    }, [sessions, activeSessionId]);

    useEffect(() => {
        if (activeSession) {
            // Default to flash if no model is set
            const model = activeSession.model || 'gemini-2.5-flash';
            setChat(createChat(model));
        }
    }, [activeSessionId, activeSession?.model]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeSession?.messages, isLoading]);

    // Load images and attachments from IndexedDB
    useEffect(() => {
        const loadAssets = async () => {
            if (!activeSession?.messages) return;

            const newGenUrls: Record<string, string> = {};
            const newAttUrls: Record<string, string> = {};

            for (const msg of activeSession.messages) {
                // Load generated images
                if (msg.generatedImageId && !generatedImageUrls[msg.generatedImageId]) {
                    try {
                        const blob = await getBlob(msg.generatedImageId);
                        if (blob) {
                            newGenUrls[msg.generatedImageId] = URL.createObjectURL(blob);
                        }
                    } catch (e) {
                        console.error(`Error loading generated image ${msg.generatedImageId}`, e);
                    }
                }

                // Load user attachments
                if (msg.attachments) {
                    for (const att of msg.attachments) {
                        if (att.fileId && !attachmentUrls[att.fileId]) {
                            try {
                                const blob = await getBlob(att.fileId);
                                if (blob) {
                                    newAttUrls[att.fileId] = URL.createObjectURL(blob);
                                }
                            } catch (e) {
                                console.error(`Error loading attachment ${att.fileId}`, e);
                            }
                        }
                    }
                }
            }

            if (Object.keys(newGenUrls).length > 0) {
                setGeneratedImageUrls(prev => ({ ...prev, ...newGenUrls }));
            }
            if (Object.keys(newAttUrls).length > 0) {
                setAttachmentUrls(prev => ({ ...prev, ...newAttUrls }));
            }
        };

        loadAssets();

        // Cleanup function for object URLs
        return () => {
            // We don't revoke here because it might cause flickering or broken images if the session is still active.
        };
    }, [activeSessionId, activeSession?.messages]);


    const createNewSession = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = (now.getMonth() + 1).toString().padStart(2, '0');
        const day = now.getDate().toString().padStart(2, '0');
        const dateString = `${year}${month}${day}`;
        const timeString = now.toLocaleTimeString();

        const newSession: ChatSession = {
            id: uuidv4(),
            name: `${dateString} ${timeString}`,
            model: 'gemini-2.5-flash', // Default to stable model
            messages: [],
        };
        setSessions(prev => [newSession, ...(Array.isArray(prev) ? prev : [])].slice(0, 25));
        setActiveSessionId(newSession.id);
    };

    const deleteSession = (id: string) => {
        setSessions(prev => prev.filter(s => s.id !== id));
        if (activeSessionId === id) {
            setActiveSessionId(sessions.length > 1 ? sessions.find(s => s.id !== id)!.id : null);
        }
    };

    const handleRenameSession = (id: string) => {
        setSessions(prev => prev.map(s => s.id === id ? { ...s, name: editingSessionName } : s));
        setEditingSessionId(null);
        setEditingSessionName('');
    };

    const updateSessionMessages = (newMessages: ChatMessage[]) => {
        setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, messages: newMessages } : s));
    };

    const toggleModel = () => {
        if (!activeSessionId) return;
        setSessions(prev => prev.map(s => {
            if (s.id === activeSessionId) {
                const newModel = s.model === 'gemini-3-pro-preview' ? 'gemini-2.5-flash' : 'gemini-3-pro-preview';
                return { ...s, model: newModel };
            }
            return s;
        }));
    };

    const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve((reader.result as string).split(',')[1]);
            reader.onerror = error => reject(error);
        });
    };

    const handleFileChange = (files: FileList | null) => {
        if (files) {
            const validFiles = Array.from(files);
            if (validFiles.length > 0) {
                setAttachedFiles(prev => [...prev, ...validFiles].slice(0, 10));
            }
        }
    };

    const removeFile = (indexToRemove: number) => {
        setAttachedFiles(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    const handlePaste = useCallback((event: ClipboardEvent) => {
        const items = event.clipboardData?.items;
        if (items) {
            const files = Array.from(items)
                .filter(item => item.kind === 'file')
                .map(item => item.getAsFile())
                .filter((file): file is File => file !== null);

            if (files.length > 0) {
                event.preventDefault();
                setAttachedFiles(prev => [...prev, ...files].slice(0, 10));
            }
        }
    }, []);

    const handleDrop = useCallback((event: DragEvent) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
        if (event.dataTransfer?.files) {
            handleFileChange(event.dataTransfer.files);
        }
    }, []);

    const handleDragOver = useCallback((event: DragEvent) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((event: DragEvent) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
    }, []);

    useEffect(() => {
        const dropzone = dropzoneRef.current;
        window.addEventListener('paste', handlePaste);
        dropzone?.addEventListener('dragenter', handleDragOver);
        dropzone?.addEventListener('dragover', handleDragOver);
        dropzone?.addEventListener('dragleave', handleDragLeave);
        dropzone?.addEventListener('drop', handleDrop);

        return () => {
            window.removeEventListener('paste', handlePaste);
            dropzone?.removeEventListener('dragenter', handleDragOver);
            dropzone?.removeEventListener('dragover', handleDragOver);
            dropzone?.removeEventListener('dragleave', handleDragLeave);
            dropzone?.removeEventListener('drop', handleDrop);
        };
    }, [handlePaste, handleDrop, handleDragOver, handleDragLeave]);

    const handleStopGeneration = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
            setIsLoading(false);
            setLoadingState('');
        }
    };

    const handleSendMessage = async () => {
        if (!activeSession || (userInput.trim() === '' && attachedFiles.length === 0)) return;

        const currentInput = userInput;
        const currentFiles = attachedFiles;
        setUserInput('');
        setAttachedFiles([]);

        // Persist files to DB and create attachments with IDs
        const newAttachments: Attachment[] = [];
        const tempUrls: Record<string, string> = {};

        for (const file of currentFiles) {
            const fileId = uuidv4();
            try {
                await setBlob(fileId, file);
                const url = URL.createObjectURL(file);
                tempUrls[fileId] = url;
                newAttachments.push({
                    url: url, // Temporary URL for immediate render
                    type: getMimeType(file), // Use robust MIME type
                    name: file.name,
                    fileId: fileId
                });
            } catch (e) {
                console.error("Failed to save file to DB:", e);
                // Fallback for immediate use if DB fails
                newAttachments.push({
                    url: URL.createObjectURL(file),
                    type: getMimeType(file),
                    name: file.name
                });
            }
        }

        // Update attachment URLs state immediately for smoother UX
        setAttachmentUrls(prev => ({ ...prev, ...tempUrls }));

        const userMessage: ChatMessage = {
            role: 'user',
            text: currentInput,
            imageUrls: [],
            attachments: newAttachments
        };
        const updatedMessages = [...activeSession.messages, userMessage];
        updateSessionMessages(updatedMessages);

        await processMessage(currentInput, currentFiles, updatedMessages);
    };

    const handleRegenerate = async () => {
        if (!activeSession || activeSession.messages.length === 0) return;

        let lastUserMessageIndex = -1;
        for (let i = activeSession.messages.length - 1; i >= 0; i--) {
            if (activeSession.messages[i].role === 'user') {
                lastUserMessageIndex = i;
                break;
            }
        }

        if (lastUserMessageIndex === -1) return;

        const lastUserMessage = activeSession.messages[lastUserMessageIndex];
        const updatedMessages = activeSession.messages.slice(0, lastUserMessageIndex + 1);
        updateSessionMessages(updatedMessages);

        // Note: For regeneration, we're not re-uploading files. 
        // Logic assumes files were already processed in previous context if they were attached.
        // If strict re-send is needed, we would need to load blobs from DB using lastUserMessage.attachments.
        // For simplicity, re-generation currently focuses on text context.
        await processMessage(lastUserMessage.text, [], updatedMessages);
    };

    const processMessage = async (prompt: string, files: File[], currentMessages: ChatMessage[]) => {
        setIsLoading(true);
        setLoadingState('');
        abortControllerRef.current = new AbortController();
        const signal = abortControllerRef.current.signal;

        try {
            if (inputMode === 'image') {
                await handleImageRequest(prompt, files, currentMessages);
            } else {
                await handleChatRequest(prompt, files, currentMessages, signal);
            }
        } catch (error) {
            if (error instanceof Error && error.name === 'AbortError') {
                const errorMessage: ChatMessage = { role: 'model', text: '🚫 생성이 중단되었습니다. / Generation stopped.' };
                updateSessionMessages([...currentMessages, errorMessage]);
            } else {
                console.error(error);
                const errorMessage: ChatMessage = { role: 'model', text: `오류가 발생했습니다: ${error instanceof Error ? error.message : 'Unknown error'}` };
                updateSessionMessages([...currentMessages, errorMessage]);
            }
        } finally {
            setIsLoading(false);
            setLoadingState('');
            abortControllerRef.current = null;
        }
    };

    const handleImageRequest = async (prompt: string, files: File[], currentMessages: ChatMessage[]) => {
        let response: GenerateContentResponse;

        try {
            if (files.length > 0) { // Edit/Reference Request
                const imageFile = files[0];
                if (!imageFile.type.startsWith('image/')) {
                    throw new Error("이미지 편집 모드에서는 이미지 파일만 지원됩니다.");
                }
                const base64Data = await fileToBase64(imageFile);
                const imagePart = { inlineData: { data: base64Data, mimeType: imageFile.type } };
                response = await editImage(prompt, imagePart, { aspectRatio });
            } else { // Generation Request
                response = await generateImage(prompt, { aspectRatio });
            }

            const imagePartData = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData;

            if (!imagePartData?.data) {
                const blockReason = response.candidates?.[0]?.safetyRatings?.find(r => r.blocked)?.category;
                const errorText = blockReason
                    ? `이미지 생성이 안전 정책에 의해 차단되었습니다. (이유: ${blockReason})`
                    : "API에서 이미지를 반환하지 않았습니다. 프롬프트를 수정해보세요.";
                throw new Error(errorText);
            }

            const imageBlob = await fetch(`data:${imagePartData.mimeType};base64,${imagePartData.data}`).then(res => res.blob());
            const imageId = uuidv4();
            await setBlob(imageId, imageBlob);

            const newUrl = URL.createObjectURL(imageBlob);
            setGeneratedImageUrls(prev => {
                const updated = { ...prev, [imageId]: newUrl };
                return updated;
            });

            const modelMessage: ChatMessage = { role: 'model', text: "요청하신 이미지입니다.", generatedImageId: imageId };
            updateSessionMessages([...currentMessages, modelMessage]);

        } catch (e) {
            throw e;
        }
    };

    const handleChatRequest = async (prompt: string, files: File[], currentMessages: ChatMessage[], signal: AbortSignal) => {
        if (!chat) return;

        // Note: Inline data type
        type InlinePart = { inlineData: { data: string, mimeType: string } };
        // Note: File API type
        type FilePart = { fileData: { fileUri: string, mimeType: string } };

        const requestParts: Array<{ text: string } | InlinePart | FilePart> = [{ text: prompt }];

        // Handle files - Smart Switching between Inline and File API
        if (files.length > 0) {
            const mediaParts = await Promise.all(files.map(async file => {
                const mimeType = getMimeType(file);
                const fileSizeMB = file.size / (1024 * 1024);

                // Fallback check
                if (mimeType === 'application/octet-stream') {
                    throw new Error(`지원되지 않는 파일 형식입니다: ${file.name}. (MIME type unknown). 지원되는 형식: MP4, MOV, PNG, JPG, PDF, TXT 등.`);
                }

                // STRATEGY: 
                // If file is > 20MB, use Gemini File API (uploadFileToGemini).
                // If file is <= 20MB, use Inline Data (Base64).
                // The Gemini API limit for inline data is roughly 20MB.

                if (fileSizeMB > 20) {
                    setLoadingState(`대용량 파일 업로드 중... (${file.name}) / Uploading large file...`);
                    try {
                        const uploadResult = await uploadFileToGemini(file);
                        return {
                            fileData: { fileUri: uploadResult.fileUri, mimeType: uploadResult.mimeType }
                        } as FilePart;
                    } catch (e) {
                        throw new Error(`파일 업로드 실패 (${file.name}): ${e instanceof Error ? e.message : 'Unknown error'}`);
                    }
                } else {
                    // Use inline for small files (faster)
                    return {
                        inlineData: { data: await fileToBase64(file), mimeType: mimeType }
                    } as InlinePart;
                }
            }));
            requestParts.push(...mediaParts);
        }

        setLoadingState('답변 생성 중... / Generating response...');
        const response = await sendMessageToChat(chat, requestParts, signal);

        const sources = Array.isArray(response.candidates?.[0]?.groundingMetadata?.groundingChunks)
            ? response.candidates[0].groundingMetadata.groundingChunks.map((chunk: any) => ({
                title: chunk.web?.title || chunk.web?.uri || 'Source',
                uri: chunk.web?.uri
            })).filter((s: any) => s.uri)
            : [];

        const text = response.text || "답변을 생성할 수 없습니다.";
        const modelMessage: ChatMessage = { role: 'model', text, sources };
        updateSessionMessages([...currentMessages, modelMessage]);
    };

    const downloadChat = () => {
        if (!activeSession) return;
        const content = activeSession.messages.map(msg => {
            let messageContent = `${msg.role.toUpperCase()}:\n${msg.text}`;
            if (msg.generatedImageId) messageContent += `\n[Generated Image: ${msg.generatedImageId}]`;
            return messageContent;
        }).join('\n\n');
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${activeSession.name}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const renderAttachments = (msg: ChatMessage) => {
        // Fix: Explicitly type attachments as Attachment[] to avoid inference issues with fallback map.
        const attachments: Attachment[] = msg.attachments || (msg.imageUrls?.map(url => ({ url, type: 'image/jpeg' } as Attachment)) || []);

        if (attachments.length === 0) return null;

        return (
            <div className="mb-2 flex gap-2 flex-wrap">
                {attachments.map((att, i) => {
                    // Resolve URL: prefer attachmentUrls (from DB), then att.url (from state), then fallback
                    const resolvedUrl = (att.fileId && attachmentUrls[att.fileId] ? attachmentUrls[att.fileId] : att.url) || att.url;

                    const isVideo = att.type?.startsWith('video/');
                    return (
                        <div key={i} className="relative group">
                            {isVideo ? (
                                <div
                                    className="relative w-24 h-24 rounded-md overflow-hidden cursor-pointer border border-white/20 bg-black"
                                    onClick={() => setLightboxData({ url: resolvedUrl, type: att.type })}
                                >
                                    <video src={resolvedUrl} className="w-full h-full object-cover" muted />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors">
                                        <PlayCircle className="text-white opacity-80" size={24} />
                                    </div>
                                </div>
                            ) : (
                                <img
                                    src={resolvedUrl}
                                    alt={att.name || `attached ${i + 1}`}
                                    className="max-h-24 max-w-xs rounded-md object-cover cursor-pointer border border-white/10"
                                    onClick={() => setLightboxData({ url: resolvedUrl, type: att.type })}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div className="flex h-full bg-transparent overflow-hidden gap-4" ref={dropzoneRef}>
            {isDragging && <div className="absolute inset-0 bg-black/50 border-4 border-dashed border-cyan-500 rounded-2xl z-20 flex items-center justify-center pointer-events-none backdrop-blur-sm"><p className="text-2xl font-bold font-sci-fi text-cyan-300 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">Drop files here</p></div>}
            <div className="w-64 p-4 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md flex flex-col">
                <button onClick={createNewSession} className="w-full btn-glass mb-4 flex items-center justify-center py-2 text-sm uppercase tracking-wider font-semibold">
                    <PlusCircle size={16} className="mr-2" /> 새 대화
                </button>
                <div className="flex-grow overflow-y-auto -mr-2 pr-2 space-y-2 custom-scrollbar">
                    {Array.isArray(sessions) && sessions.map(session => (
                        <div key={session.id} onClick={() => setActiveSessionId(session.id)}
                            className={`group p-3 rounded-lg cursor-pointer flex justify-between items-center transition-all ${activeSessionId === session.id ? 'bg-cyan-900/30 border border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.2)]' : 'bg-slate-800/40 border border-transparent hover:border-white/10 hover:bg-slate-700/50'}`}>
                            {editingSessionId === session.id ? (
                                <input type="text" value={editingSessionName} onChange={e => setEditingSessionName(e.target.value)} onBlur={() => handleRenameSession(session.id)} onKeyDown={e => { if (e.key === 'Enter') handleRenameSession(session.id) }} autoFocus className="bg-transparent w-full focus:outline-none text-slate-200 text-sm" />
                            ) : (
                                <span className={`truncate text-sm ${activeSessionId === session.id ? 'text-cyan-300 font-medium' : 'text-slate-300'}`}>{session.name}</span>
                            )}
                            <div className="flex items-center">
                                <button onClick={(e) => { e.stopPropagation(); setEditingSessionId(session.id); setEditingSessionName(session.name); }} className="text-slate-500 hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity mr-2"><Edit3 size={14} /></button>
                                <button onClick={(e) => { e.stopPropagation(); deleteSession(session.id); }} className="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 flex flex-col p-5 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md overflow-hidden relative">
                {activeSession && (
                    <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4">
                        <div className="flex items-center gap-4 flex-1 min-w-0">
                            <h2 className="text-lg font-semibold text-cyan-100 truncate font-sci-fi tracking-wide">{activeSession.name}</h2>
                            <button
                                onClick={toggleModel}
                                className={`flex items-center px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm ${activeSession.model === 'gemini-3-pro-preview'
                                    ? 'bg-purple-900/40 text-purple-200 border border-purple-500/50 hover:bg-purple-800/60 hover:shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                                    : 'bg-cyan-900/40 text-cyan-200 border border-cyan-500/50 hover:bg-cyan-800/60 hover:shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                                    }`}
                                title={activeSession.model === 'gemini-3-pro-preview' ? 'Gemini 3.0 Pro Preview (High Intelligence, May be overloaded)' : 'Gemini 2.5 Flash (Fast, Stable)'}
                            >
                                {activeSession.model === 'gemini-3-pro-preview'
                                    ? <><Brain size={14} className="mr-1.5" /> 3.0 Pro</>
                                    : <><Zap size={14} className="mr-1.5" /> 2.5 Flash</>
                                }
                            </button>
                        </div>
                        <button onClick={downloadChat} className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors border border-transparent hover:border-white/10" title="Download chat"><Download size={18} /></button>
                    </div>
                )}
                <div className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-5 mb-4 custom-scrollbar">
                    {activeSession?.messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-4 rounded-2xl max-w-[85%] sm:max-w-2xl w-fit ${msg.role === 'user' ? 'bg-cyan-900/30 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)] rounded-tr-sm' : 'bg-slate-800/50 border border-white/5 shadow-inner rounded-tl-sm'} overflow-hidden`}>
                                {renderAttachments(msg)}
                                {msg.text && (
                                    <div className="prose prose-invert prose-sm max-w-none break-words">
                                        <ReactMarkdown
                                            components={{
                                                pre: ({ node, ...props }) => (
                                                    <div className="not-prose bg-black/30 p-3 rounded-lg my-2 overflow-hidden">
                                                        <pre {...props} className="whitespace-pre-wrap break-words font-mono text-sm" />
                                                    </div>
                                                ),
                                                code: ({ node, ...props }) => (
                                                    <code {...props} className="whitespace-pre-wrap break-words font-mono" />
                                                )
                                            }}
                                        >
                                            {msg.text}
                                        </ReactMarkdown>
                                    </div>
                                )}
                                {msg.generatedImageId && generatedImageUrls[msg.generatedImageId] && (
                                    <div className="mt-2">
                                        <img
                                            src={generatedImageUrls[msg.generatedImageId]}
                                            alt="Generated"
                                            className="max-h-64 rounded-md cursor-pointer border border-white/10"
                                            onClick={() => setLightboxData({ url: generatedImageUrls[msg.generatedImageId!], type: 'image/png' })}
                                        />
                                    </div>
                                )}
                                {msg.sources && msg.sources.length > 0 && (
                                    <div className="mt-2 pt-2 border-t border-white/20">
                                        <h4 className="text-xs font-semibold text-gray-400 mb-1">Sources:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {msg.sources.map((source, i) => (
                                                <a key={i} href={source.uri} target="_blank" rel="noopener noreferrer" className="text-xs bg-gray-600 hover:bg-gray-500 px-2 py-1 rounded-full transition-colors">
                                                    {source.title}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="p-4 rounded-2xl rounded-tl-sm bg-slate-800/50 border border-white/5 flex items-center gap-3 shadow-inner">
                                <Loader2 className="animate-spin text-cyan-400" />
                                <span className="text-sm text-cyan-200 animate-pulse font-medium tracking-wide">{loadingState || '신호 수신 중...'}</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                <div className="mt-auto border-t border-white/5 pt-4">
                    {attachedFiles.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-2 bg-slate-900/40 p-2 rounded-xl border border-white/5">
                            {attachedFiles.map((file, index) => {
                                const isVideo = file.type.startsWith('video/');
                                return (
                                    <div key={index} className="relative group rounded-lg overflow-hidden border border-white/10">
                                        {isVideo ? (
                                            <div className="h-16 w-16 bg-black/60 flex items-center justify-center">
                                                <Video size={20} className="text-cyan-400" />
                                            </div>
                                        ) : (
                                            <img src={URL.createObjectURL(file)} alt={file.name} className="h-16 w-16 object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                        )}
                                        <button onClick={() => removeFile(index)} className="absolute top-1 right-1 bg-red-500/80 hover:bg-red-500 text-white rounded-full p-0.5 z-10 transition-colors backdrop-blur-sm"><X size={12} /></button>
                                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-1 pt-4">
                                            <span className="text-[9px] text-white truncate block">{file.name}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                    <div className="relative">
                        <textarea
                            value={userInput}
                            onChange={e => setUserInput(e.target.value)}
                            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
                            placeholder={inputMode === 'chat' ? '메시지를 입력하거나 파일을 첨부하세요...' : '이미지 생성을 위한 프롬프트를 입력하세요...'}
                            rows={Math.min(5, (userInput.match(/\n/g) || []).length + 1)}
                            className="input-glass w-full p-4 pl-12 pr-14 leading-relaxed resize-none custom-scrollbar"
                        />
                        {!isLoading && activeSession && activeSession.messages.length > 0 && (
                            <button
                                onClick={handleRegenerate}
                                className="absolute top-3 right-14 text-slate-500 hover:text-cyan-400 transition-colors bg-slate-900/50 p-1.5 rounded-md border border-white/5 backdrop-blur-sm"
                                title="다시 생성 / Regenerate"
                            >
                                <RotateCcw size={16} />
                            </button>
                        )}
                        <div className="absolute left-3 top-3">
                            <label className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-cyan-300 cursor-pointer block transition-colors">
                                <Paperclip size={20} />
                                <input type="file" multiple onChange={e => handleFileChange(e.target.files)} className="hidden" />
                            </label>
                        </div>
                        <button
                            onClick={isLoading ? handleStopGeneration : handleSendMessage}
                            className={`absolute right-3 bottom-3 p-2.5 rounded-lg transition-all shadow-md ${isLoading ? 'bg-red-900/50 text-red-300 border border-red-500/50 hover:bg-red-800/60' : 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]'}`}
                            title={isLoading ? "중지" : "전송"}
                        >
                            {isLoading ? <Square size={18} fill="currentColor" /> : <Send size={18} className="translate-x-0.5" />}
                        </button>
                    </div>
                    <div className="flex items-center justify-between mt-3 px-1 text-sm">
                        <div className="flex items-center bg-slate-900/50 p-1 rounded-lg border border-white/5 backdrop-blur-sm">
                            <button onClick={() => setInputMode('chat')} className={`px-4 py-1.5 rounded-md font-semibold transition-all ${inputMode === 'chat' ? 'bg-cyan-600/30 text-cyan-200 shadow-inner border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'}`}><MessageSquare size={14} className="inline mr-1.5 -mt-0.5" /> Chat</button>
                            <button onClick={() => setInputMode('image')} className={`px-4 py-1.5 rounded-md font-semibold transition-all ${inputMode === 'image' ? 'bg-purple-600/30 text-purple-200 shadow-inner border border-purple-500/30' : 'text-slate-400 hover:text-slate-200'}`}><Sparkles size={14} className="inline mr-1.5 -mt-0.5" /> Image</button>
                        </div>
                        {inputMode === 'image' && (
                            <div className="flex items-center gap-2 bg-slate-900/50 py-1 px-3 rounded-lg border border-white/5 backdrop-blur-sm">
                                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Ratio</label>
                                <select value={aspectRatio} onChange={e => setAspectRatio(e.target.value)} className="bg-transparent text-cyan-200 text-sm font-semibold focus:outline-none appearance-none cursor-pointer">
                                    <option value="1:1" className="bg-slate-900">1:1</option>
                                    <option value="16:9" className="bg-slate-900">16:9</option>
                                    <option value="9:16" className="bg-slate-900">9:16</option>
                                    <option value="4:3" className="bg-slate-900">4:3</option>
                                    <option value="3:4" className="bg-slate-900">3:4</option>
                                </select>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {lightboxData && (
                <Lightbox
                    imageUrl={lightboxData.url}
                    type={lightboxData.type}
                    onClose={() => setLightboxData(null)}
                />
            )}
        </div>
    );
};

export default PromptLab;
