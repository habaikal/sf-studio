
import React, { useState, useEffect, useRef } from 'react';
import { VideoHistoryItem } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { generateVideo, checkVideoOperation, generateMagicVideoPrompt, generateImageWithImagen } from '../../services/geminiService';
import { getBlob, setBlob, deleteBlob } from '../../services/dbService';
import { v4 as uuidv4 } from 'uuid';
import { Film, Upload, Download, Trash2, Loader2, PlayCircle, ImagePlus, X, Sparkles, ShieldOff, Square, ChevronUp, ChevronDown, Library, Eye, Info, Layers, Wand2 } from 'lucide-react';
import { HarmCategory, HarmBlockThreshold } from '@google/genai';

interface VideoStudioProps {
    setApiKeyModalOpen: (isOpen: boolean) => void;
}

const loadingMessages = [
    "시나리오를 구상하고 있습니다...", "캐릭터의 스타일을 정의하고 있습니다...", "조명을 설정하고 있습니다...", "카메라 앵글을 잡고 있습니다...", "촬영 준비 중입니다...", "첫 번째 컷을 촬영하고 있습니다...", "장면을 렌더링하고 있습니다...", "특수 효과를 추가하고 있습니다...", "사운드 디자인을 입히고 있습니다...", "최종 편집 중입니다...",
    "Imagining the scenario...", "Defining character styles...", "Setting up the lighting...", "Choosing camera angles...", "Preparing for the shoot...", "Filming the first cut...", "Rendering the scene...", "Adding special effects...", "Incorporating sound design...", "Finalizing the edit...",
];

const videoTemplates = [
    {
        id: 'action',
        label: '💥 [액션 / 블록버스터] (Action & Blockbuster)',
        prompt: 'in the visual style of Michael Bay and Zack Snyder, known for high-octane action, dramatic slow motion, high contrast, intense explosions, and epic cinematic scale',
        description: '특징: 터지고 부서지는 타격감, 슬로우 모션, 강렬한 대비, 웅장한 스케일. 적용: 슈퍼히어로물, 전쟁, 자동차 추격, 3D 전투씬.',
        color: 'bg-red-900/60 hover:bg-red-800/70 border-red-700/50 text-red-100'
    },
    {
        id: 'romance',
        label: '💘 [로맨스 / 감성] (Romance & Emotional)',
        prompt: 'in the visual style of Wong Kar-wai and Joe Wright, known for moody atmospheric lighting, rich emotional colors, soft focus bokeh, and sentimental storytelling',
        description: '특징: 부드러운 빛, 아웃포커싱(보케), 따뜻한 색감, 인물의 감정선 집중. 적용: 멜로 영화, 감성 브이로그, 커플 화보, 드라마틱한 인물 숏.',
        color: 'bg-pink-900/60 hover:bg-pink-800/70 border-pink-700/50 text-pink-100'
    },
    {
        id: 'thriller',
        label: '🔪 [스릴러 / 느와르] (Thriller & Noir)',
        prompt: 'in the visual style of David Fincher and Christopher Nolan, known for low-key lighting, deep shadows, cold gritty color palettes, and intense psychological tension',
        description: '특징: 어두운 그림자, 차가운 톤(초록/파랑), 긴장감, 실루엣 강조. 적용: 범죄 수사물, 공포 게임, 미스터리, 좀비물.',
        color: 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-600/50 text-slate-200'
    },
    {
        id: 'scifi',
        label: '🚀 [SF / 사이버펑크] (Sci-Fi & Cyberpunk)',
        prompt: 'in the visual style of Denis Villeneuve and Ridley Scott, known for stunning futuristic visuals, neon volumetric lighting, brutalist architecture, and immersive sci-fi atmosphere',
        description: '특징: 네온 사인, 기하학적 구조, 금속 질감, 압도적인 배경 스케일. 적용: 미래 도시, 로봇, 우주선, 하이테크 장비.',
        color: 'bg-cyan-900/60 hover:bg-cyan-800/70 border-cyan-700/50 text-cyan-100'
    },
    {
        id: 'fantasy',
        label: '🏰 [판타지 / 에픽] (Fantasy & Epic)',
        prompt: 'in the visual style of Peter Jackson and Guillermo del Toro, known for epic world-building, magical realism, intricate creature designs, and grand cinematic landscapes',
        description: '특징: 마법 같은 빛, 거대한 자연, 신비로움, 고전적인 미학. 적용: 중세 판타지, 마법사, 괴물, 신화적인 장면.',
        color: 'bg-amber-900/60 hover:bg-amber-800/70 border-amber-700/50 text-amber-100'
    },
    {
        id: 'animation',
        label: '🎨 [3D 애니 / 동화] (3D Animation)',
        prompt: 'in the visual style of Pixar and Disney Animation, known for vibrant colors, subsurface scattering textures, expressive character designs, and heartwarming storytelling',
        description: '특징: 쨍하고 예쁜 색감, 말랑한 피부 질감(SSS), 사랑스럽고 활기찬 분위기. 적용: 귀여운 캐릭터 영상, 아이들을 위한 콘텐츠, 힐링 영상.',
        color: 'bg-orange-600/60 hover:bg-orange-500/70 border-orange-400/50 text-white'
    }
];

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
};

const videoToThumbnailBlob = (videoUrl: string): Promise<Blob | null> => {
    return new Promise(resolve => {
        const video = document.createElement('video');
        video.src = videoUrl;
        video.crossOrigin = 'anonymous';
        video.onloadeddata = () => {
            video.currentTime = 1; // Seek to 1s to get a frame
        };
        video.onseeked = () => {
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            if (!ctx) return resolve(null);
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            canvas.toBlob(blob => resolve(blob), 'image/jpeg', 0.8);
        };
        video.onerror = () => resolve(null);
    });
};


const VideoStudio: React.FC<VideoStudioProps> = ({ setApiKeyModalOpen }) => {
    const [videoHistory, setVideoHistory] = useLocalStorage<VideoHistoryItem[]>('videoHistory', []);
    const [prompt, setPrompt] = useState('');
    const [model, setModel] = useState('veo-3.0-generate-001');
    const [aspectRatio, setAspectRatio] = useState('16:9');
    const [resolution, setResolution] = useState('720p');
    const [noGuard, setNoGuard] = useState(false);
    const [isProMode, setIsProMode] = useState(false);
    const [prioritizeFreedom, setPrioritizeFreedom] = useState(false);
    const [removeBackground, setRemoveBackground] = useState(false); // New state for remove background
    const [isTemplatesOpen, setIsTemplatesOpen] = useState(false);

    const [startFrame, setStartFrame] = useState<{ file: File; url: string; base64: string } | null>(null);
    const [endFrame, setEndFrame] = useState<{ file: File; url: string; base64: string } | null>(null);

    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [generatedVideo, setGeneratedVideo] = useState<{ url: string; id: string } | null>(null);
    const [historyThumbnails, setHistoryThumbnails] = useState<Record<string, string>>({});

    const startFrameInputRef = useRef<HTMLInputElement>(null);
    const endFrameInputRef = useRef<HTMLInputElement>(null);
    const pollingIntervalRef = useRef<number | null>(null);
    const loadingMessageIntervalRef = useRef<number | null>(null);

    const models = [
        { label: 'Veo 3.1 Preview', value: 'veo-3.1-generate-preview' },
        { label: 'Veo 3.1 Fast Preview', value: 'veo-3.1-fast-generate-preview' },
        { label: 'Veo 3', value: 'veo-3.0-generate-001' },
        { label: 'Veo 3 Fast', value: 'veo-3.0-fast-generate-001' },
    ];

    useEffect(() => {
        const urls: Record<string, string> = {};
        const loadHistoryThumbnails = async () => {
            if (!Array.isArray(videoHistory)) return;
            for (const item of videoHistory) {
                if (item.thumbnailId) {
                    try {
                        const blob = await getBlob(item.thumbnailId);
                        if (blob) {
                            urls[item.id] = URL.createObjectURL(blob);
                        }
                    } catch (e) {
                        console.error(`Failed to load history thumbnail ${item.thumbnailId}`, e);
                    }
                }
            }
            setHistoryThumbnails(urls);
        };

        loadHistoryThumbnails();

        return () => {
            Object.values(urls).forEach(URL.revokeObjectURL);
            if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
            if (loadingMessageIntervalRef.current) clearInterval(loadingMessageIntervalRef.current);
        };
    }, [videoHistory]);

    useEffect(() => {
        if (isProMode) {
            setModel('veo-3.1-generate-preview');
            setPrioritizeFreedom(false);
        }
    }, [isProMode]);

    useEffect(() => {
        if (prioritizeFreedom) {
            setIsProMode(false);
        }
    }, [prioritizeFreedom]);

    useEffect(() => {
        // If a model that does not support 1080p is selected (i.e., not a veo-3.1 model),
        // and the current resolution is 1080p, reset it to 720p to prevent errors.
        if (!model.includes('veo-3.1') && resolution === '1080p') {
            setResolution('720p');
        }
    }, [model]);


    const handleImageUpload = async (file: File | null, type: 'start' | 'end') => {
        if (file) {
            const url = URL.createObjectURL(file);
            const base64 = await fileToBase64(file);
            const frame = { file, url, base64 };
            if (type === 'start') setStartFrame(frame);
            else setEndFrame(frame);
        }
    };

    const cleanupIntervals = () => {
        if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
        if (loadingMessageIntervalRef.current) clearInterval(loadingMessageIntervalRef.current);
        pollingIntervalRef.current = null;
        loadingMessageIntervalRef.current = null;
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setGeneratedVideo(null);
        setLoadingMessage(loadingMessages[0]);

        let messageIndex = 0;
        loadingMessageIntervalRef.current = window.setInterval(() => {
            messageIndex = (messageIndex + 1) % loadingMessages.length;
            setLoadingMessage(loadingMessages[messageIndex]);
        }, 3000);

        try {
            if (!prompt && !startFrame) {
                throw new Error("프롬프트를 입력하거나 시작 이미지를 업로드해주세요. / Please enter a prompt or upload a start frame.");
            }

            const safetySettings = noGuard ? [{ category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE }, { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE }, { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE }, { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE }] : undefined;

            const currentModel = prioritizeFreedom ? 'veo-3.0-fast-generate-preview' : isProMode ? 'veo-3.1-generate-preview' : model; // Fixed prioritizeFreedom model to fast preview

            let finalPrompt = prompt;
            if (removeBackground) {
                finalPrompt += " Remove the background completely and leave only the character without shadows. Make sure the background is fully transparent -alpha channel PNG, with smooth edges and natural lighting.";
            }

            const config = { model: currentModel, aspectRatio, resolution };

            const startFramePayload = startFrame ? { imageBytes: startFrame.base64, mimeType: startFrame.file.type } : undefined;
            const endFramePayload = endFrame ? { imageBytes: endFrame.base64, mimeType: endFrame.file.type } : undefined;

            // API Key check for Pro models
            if (currentModel.includes('veo-3.1')) {
                if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
                    try {
                        const hasKey = await window.aistudio.hasSelectedApiKey();
                        if (!hasKey) {
                            setApiKeyModalOpen(true);
                            throw new Error("API 키를 선택해야 합니다. / An API key must be selected for Pro models.");
                        }
                    } catch (error) {
                        console.error("Error checking for API key:", error);
                        setApiKeyModalOpen(true); // Assume key is needed if check fails
                        throw new Error("API 키 확인 중 오류가 발생했습니다. 다시 시도해주세요. / Error checking API key. Please try again.");
                    }
                } else {
                    console.warn("API key selection not available. Assuming API_KEY is set in env.");
                }
            }


            let operation = await generateVideo(finalPrompt, config, safetySettings, startFramePayload, endFramePayload);

            const pollOperation = async (): Promise<any> => {
                if (!operation.done) {
                    await new Promise(resolve => setTimeout(resolve, 5000));
                    try {
                        operation = await checkVideoOperation(operation);
                        return pollOperation();
                    } catch (e: any) {
                        if (e.message?.includes("Requested entity was not found")) {
                            setApiKeyModalOpen(true);
                            throw new Error("API 키가 유효하지 않거나 만료되었습니다. 다시 선택해주세요. / The API key is invalid or has expired. Please select it again.");
                        }
                        throw e; // re-throw other errors
                    }
                }
                return operation;
            }

            const finalOperation = await pollOperation();
            cleanupIntervals();

            if (finalOperation.error) {
                throw new Error(`API 오류: ${finalOperation.error.message} (코드: ${finalOperation.error.code}) / API Error: ${finalOperation.error.message} (Code: ${finalOperation.error.code})`);
            }

            const result = finalOperation.response;

            if (result?.blockReason) {
                let reasonMessage = `프롬프트가 안전 정책에 의해 차단되었습니다 (이유: ${result.blockReason}).`;
                if (result.blockReasonMessage) reasonMessage += ` 상세: ${result.blockReasonMessage}`;

                if (result.safetyFeedback && Array.isArray(result.safetyFeedback)) {
                    const feedbackDetails = result.safetyFeedback.map((fb: any) => `${fb.category} (${fb.probability})`).join(', ');
                    reasonMessage += ` [피드백: ${feedbackDetails}]`;
                }
                throw new Error(reasonMessage);
            }

            const videoUri = result?.generatedVideos?.[0]?.video?.uri;
            if (!videoUri) {
                throw new Error("비디오 생성이 완료되었지만, API에서 비디오를 반환하지 않았습니다. 프롬프트를 수정하거나 다른 모델을 시도해보세요. / Video generation completed, but no video was returned. Try modifying the prompt or using a different model.");
            }

            const videoResponse = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
            if (!videoResponse.ok) throw new Error("생성된 비디오를 다운로드하는 데 실패했습니다. / Failed to download the generated video.");

            const videoBlob = await videoResponse.blob();
            const videoId = uuidv4();
            await setBlob(videoId, videoBlob);

            const videoUrl = URL.createObjectURL(videoBlob);
            setGeneratedVideo({ url: videoUrl, id: videoId });

            const thumbnailBlob = await videoToThumbnailBlob(videoUrl);
            const thumbnailId = thumbnailBlob ? uuidv4() : undefined;
            if (thumbnailId && thumbnailBlob) {
                await setBlob(thumbnailId, thumbnailBlob);
            }

            const newHistoryItem: VideoHistoryItem = {
                id: uuidv4(),
                prompt,
                videoId,
                thumbnailId,
                settings: { model: currentModel, aspectRatio, resolution, noGuard, isProMode, prioritizeFreedom },
            };
            setVideoHistory(prev => [newHistoryItem, ...(Array.isArray(prev) ? prev : [])].slice(0, 25));

        } catch (err) {
            cleanupIntervals();
            console.error(err);
            setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다. / An unknown error occurred.");
        } finally {
            cleanupIntervals();
            setIsLoading(false);
        }
    };

    const handleAutoMagicGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setGeneratedVideo(null);
        setLoadingMessage('AI가 아이디어를 분석하여 시네마틱 프롬프트로 변환 중입니다...');

        try {
            if (!prompt.trim()) {
                throw new Error("마법사 기능을 사용하려면 짧은 아이디어를 먼저 입력해주세요. / Enter a short idea to use the Auto-Magic trick.");
            }

            // API Key check
            if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
                const hasKey = await window.aistudio.hasSelectedApiKey();
                if (!hasKey) {
                    setApiKeyModalOpen(true);
                    throw new Error("API 키를 선택해야 합니다. / An API key must be selected.");
                }
            }

            // 1. Generate detailed prompt
            const magicPrompt = await generateMagicVideoPrompt(prompt);
            setPrompt(magicPrompt.prompt); // Update UI with detailed prompt
            setLoadingMessage('고품질 시작 프레임을 생성하고 있습니다 (Imagen 3)...');

            // 2. Generate Start Frame
            const imageResult = await generateImageWithImagen(
                magicPrompt.prompt,
                magicPrompt.negativePrompt,
                { aspectRatio: '16:9' } // Auto-magic defaults to 16:9
            );

            const imageBase64 = imageResult.generatedImages[0].image.imageBytes;

            // Create a File object for the UI display
            const byteCharacters = atob(imageBase64);
            const byteNumbers = new Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
                byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: 'image/png' });
            const file = new File([blob], "magic_start_frame.png", { type: "image/png" });

            const newStartFrame = {
                file: file,
                url: URL.createObjectURL(blob),
                base64: imageBase64
            };
            setStartFrame(newStartFrame);
            setAspectRatio('16:9'); // Match ratio
            setIsProMode(true); // use Veo 3.1 Pro

            // 3. Video Generation
            setLoadingMessage('비디오를 렌더링하고 있습니다... (Veo 3.1 Pro)');

            let messageIndex = 0;
            loadingMessageIntervalRef.current = window.setInterval(() => {
                messageIndex = (messageIndex + 1) % loadingMessages.length;
                setLoadingMessage(loadingMessages[messageIndex]);
            }, 3000);

            const config = { model: 'veo-3.1-generate-preview', aspectRatio: '16:9', resolution: '1080p' };
            const startFramePayload = { imageBytes: imageBase64, mimeType: 'image/png' };

            let operation = await generateVideo(magicPrompt.prompt, config, undefined, startFramePayload, undefined);

            const pollOperation = async (): Promise<any> => {
                if (!operation.done) {
                    await new Promise(resolve => setTimeout(resolve, 5000));
                    operation = await checkVideoOperation(operation);
                    return pollOperation();
                }
                return operation;
            }

            const finalOperation = await pollOperation();
            cleanupIntervals();

            if (finalOperation.error) {
                throw new Error(`API 오류: ${finalOperation.error.message} (코드: ${finalOperation.error.code})`);
            }

            const result = finalOperation.response;
            const videoUri = result?.generatedVideos?.[0]?.video?.uri;
            if (!videoUri) throw new Error("비디오 생성이 완료되었지만, API에서 비디오를 반환하지 않았습니다.");

            const apiKey = localStorage.getItem('gemini_api_key') || process.env.API_KEY;
            const videoResponse = await fetch(`${videoUri}&key=${apiKey}`);
            if (!videoResponse.ok) throw new Error("생성된 비디오를 다운로드하는 데 실패했습니다.");

            const videoBlob = await videoResponse.blob();
            const videoId = uuidv4();
            await setBlob(videoId, videoBlob);
            const videoUrl = URL.createObjectURL(videoBlob);
            setGeneratedVideo({ url: videoUrl, id: videoId });

            const thumbnailBlob = await videoToThumbnailBlob(videoUrl);
            const thumbnailId = thumbnailBlob ? uuidv4() : undefined;
            if (thumbnailId && thumbnailBlob) await setBlob(thumbnailId, thumbnailBlob);

            const newHistoryItem: VideoHistoryItem = {
                id: uuidv4(),
                prompt: magicPrompt.prompt,
                videoId,
                thumbnailId,
                settings: { model: 'veo-3.1-generate-preview', aspectRatio: '16:9', resolution: '1080p', noGuard: false, isProMode: true, prioritizeFreedom: false },
            };
            setVideoHistory(prev => [newHistoryItem, ...(Array.isArray(prev) ? prev : [])].slice(0, 25));

        } catch (err) {
            cleanupIntervals();
            console.error(err);
            setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.");
        } finally {
            cleanupIntervals();
            setIsLoading(false);
        }
    };

    const loadFromHistory = async (item: VideoHistoryItem) => {
        setPrompt(item.prompt);
        setModel(item.settings.model);
        setAspectRatio(item.settings.aspectRatio);
        setResolution(item.settings.resolution);
        setNoGuard(item.settings.noGuard);
        setIsProMode(item.settings.isProMode ?? false);
        setPrioritizeFreedom(item.settings.prioritizeFreedom ?? false);
        setRemoveBackground(item.settings.removeBackground ?? false); // Load remove background setting

        if (generatedVideo?.url) URL.revokeObjectURL(generatedVideo.url);

        try {
            const videoBlob = await getBlob(item.videoId);
            if (videoBlob) {
                const url = URL.createObjectURL(videoBlob);
                setGeneratedVideo({ url, id: item.videoId });
            } else {
                setGeneratedVideo(null);
            }
        } catch (e) {
            console.error("Error loading video from history:", e);
            setGeneratedVideo(null);
        }

        setStartFrame(null);
        setEndFrame(null);
    };

    const deleteFromHistory = async (id: string) => {
        const itemToDelete = videoHistory.find(item => item.id === id);
        if (itemToDelete) {
            await deleteBlob(itemToDelete.videoId);
            if (itemToDelete.thumbnailId) await deleteBlob(itemToDelete.thumbnailId);
        }
        setVideoHistory(prev => Array.isArray(prev) ? prev.filter(item => item.id !== id) : []);
    };

    const handleOptimizeForTransparency = () => {
        setPrompt(prev => prev + " Remove the background completely and leave only the character without shadows. Make sure the background is fully transparent -alpha channel PNG, with smooth edges and natural lighting.");
        setRemoveBackground(true);
        setIsProMode(false); // Transparency often works better with specific models
        setPrioritizeFreedom(false);
        setNoGuard(true); // Allow more freedom for transparency
    };

    const toggleTemplate = (templatePrompt: string) => {
        // Robust check to see if the template is already in the prompt
        if (prompt.includes(templatePrompt)) {
            setPrompt(prompt.replace(templatePrompt, '').replace(/,\s*$/, '').trim());
        } else {
            const separator = prompt.trim().length > 0 ? ', ' : '';
            setPrompt(prompt.trim() + separator + templatePrompt);
        }
    };

    return (
        <div className="flex h-full bg-transparent overflow-hidden gap-4">
            <div className="w-[45%] flex flex-col">
                <div className="flex-1 space-y-4 overflow-y-auto pr-2 -mr-2 custom-scrollbar">
                    <div className="flex-none p-5 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md">
                        <div className="flex items-center mb-3">
                            <Film className="text-purple-400 mr-3" />
                            <h1 className="text-xl font-bold text-purple-300">비디오 스튜디오 / Video Studio</h1>
                        </div>

                        {/* Cinematic Style Templates Accordion */}
                        <div className="mb-3 bg-gray-800/50 rounded-lg border border-white/10 overflow-hidden">
                            <button
                                onClick={() => setIsTemplatesOpen(!isTemplatesOpen)}
                                className="w-full flex justify-between items-center p-3 text-md font-bold text-purple-300 hover:bg-white/5 transition-colors"
                            >
                                <div className="flex items-center">
                                    <Library className="mr-2" size={18} />
                                    <span>🎬 시네마틱 스타일 템플릿 / Cinematic Style Templates</span>
                                </div>
                                {isTemplatesOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                            </button>

                            {isTemplatesOpen && (
                                <div className="p-2 grid grid-cols-1 gap-2 border-t border-white/10">
                                    {videoTemplates.map((template) => (
                                        <button
                                            key={template.id}
                                            onClick={() => toggleTemplate(template.prompt)}
                                            title={template.description}
                                            className={`w - full text - left py - 2 px - 3 rounded - lg text - sm font - semibold transition - all transform hover: scale - [1.02] border ${template.color} ${prompt.includes(template.prompt) ? 'ring-2 ring-white' : ''}`}
                                        >
                                            {template.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <textarea
                            value={prompt}
                            onChange={e => setPrompt(e.target.value)}
                            placeholder="Enter your prompt here..."
                            rows={5}
                            className="input-glass w-full p-3 mt-3 font-mono text-sm leading-relaxed"
                        />

                        <div className="grid grid-cols-2 gap-3 mt-3">
                            <div onClick={() => startFrameInputRef.current?.click()} className="cursor-pointer h-24 bg-gray-800/70 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-600 hover:border-purple-500 transition-colors relative group">
                                <input type="file" ref={startFrameInputRef} className="hidden" onChange={e => handleImageUpload(e.target.files?.[0] || null, 'start')} accept="image/*" />
                                {startFrame ? <>
                                    <img src={startFrame.url} alt="Start frame" className="h-full w-full object-contain p-1 rounded" />
                                    <button onClick={(e) => { e.stopPropagation(); setStartFrame(null); }} className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"><X size={14} /></button>
                                </> : <><ImagePlus className="mb-1 text-gray-400" /> <p className="text-xs text-gray-400">시작 이미지 / Start Image</p></>}
                            </div>
                            <div onClick={() => endFrameInputRef.current?.click()} className="cursor-pointer h-24 bg-gray-800/70 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-600 hover:border-purple-500 transition-colors relative group">
                                <input type="file" ref={endFrameInputRef} className="hidden" onChange={e => handleImageUpload(e.target.files?.[0] || null, 'end')} accept="image/*" />
                                {endFrame ? <>
                                    <img src={endFrame.url} alt="End frame" className="h-full w-full object-contain p-1 rounded" />
                                    <button onClick={(e) => { e.stopPropagation(); setEndFrame(null); }} className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"><X size={14} /></button>
                                </> : <><ImagePlus className="mb-1 text-gray-400" /> <p className="text-xs text-gray-400">종료 이미지 / End Image</p></>}
                            </div>
                        </div>
                    </div>

                    <div className="flex-none p-5 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md flex flex-col overflow-hidden">
                        <h2 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider font-sci-fi flex items-center border-b border-white/5 pb-2"><Layers className="mr-2" size={16} /> Settings</h2>
                        <div className="space-y-4 overflow-y-auto pr-2 -mr-4 flex-1 custom-scrollbar">
                            <div>
                                <label className="text-xs font-semibold text-slate-400 mb-2 block uppercase tracking-wider">모델 / Model</label>
                                <select value={model} onChange={e => setModel(e.target.value)} disabled={isProMode || prioritizeFreedom} className="input-glass w-full p-2 text-sm appearance-none disabled:opacity-50">
                                    {models.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-sm font-semibold text-gray-300 mb-1 block">화면 비율 / Aspect Ratio</label>
                                    <select value={aspectRatio} onChange={e => setAspectRatio(e.target.value)} className="w-full p-2 bg-gray-900/70 rounded-lg border border-white/20">
                                        <option value="16:9">16:9 (Landscape)</option>
                                        <option value="9:16">9:16 (Portrait)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-gray-300 mb-1 block">해상도 / Resolution</label>
                                    <select value={resolution} onChange={e => setResolution(e.target.value)} className="w-full p-2 bg-gray-900/70 rounded-lg border border-white/20">
                                        <option value="720p">720p</option>
                                        <option value="1080p" disabled={!model.includes('veo-3.1')}>
                                            1080p {!model.includes('veo-3.1') && '(Veo 3.1+ 전용)'}
                                        </option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-2 pt-2">
                                <label className="flex items-center space-x-2 cursor-pointer" title="활성화 시 모든 안전 필터를 끕니다. (주의 필요)"><input type="checkbox" checked={noGuard} onChange={e => setNoGuard(e.target.checked)} className="form-checkbox bg-gray-700 border-gray-600 text-purple-500 focus:ring-purple-600" /> <span>가드 해제 / Guard Off</span></label>
                                <label
                                    className="flex items-center space-x-2 cursor-pointer"
                                    title={
                                        isProMode ? '활성화 시 기본 모델보다 더 많은 크레딧을 사용합니다. (Veo 3.1 Pro)' :
                                            '기본 모델보다 더 강력한 AI 모델을 사용합니다. (크레딧 사용량 증가)'
                                    }
                                >
                                    <input type="checkbox" checked={isProMode} onChange={e => setIsProMode(e.target.checked)} className="form-checkbox bg-gray-700 border-gray-600 text-fuchsia-500 focus:ring-fuchsia-600" />
                                    <div className={`flex items - center gap - 1 ${isProMode ? 'text-fuchsia-400 font-bold' : ''}`}><Eye size={14} /><span>프로 모드 / Pro Mode</span></div>
                                </label>
                                <label className="flex items-center space-x-2 cursor-pointer" title="Veo 3 모델을 사용하며, 창의적 자유도를 우선시합니다. (세부 제어는 어려울 수 있음)"><input type="checkbox" checked={prioritizeFreedom} onChange={e => setPrioritizeFreedom(e.target.checked)} className="form-checkbox bg-gray-700 border-gray-600 text-teal-500 focus:ring-teal-600" /> <span className={`${prioritizeFreedom ? 'text-teal-400 font-bold' : ''}`}>창작 자유도 우선 (Veo 3)</span></label>
                            </div>
                        </div>
                    </div>

                    {/* Remove Background for 3D Graphic Animation */}
                    <div className="flex-none p-4 bg-gray-900/50 rounded-lg border border-white/10 flex flex-col overflow-hidden">
                        <h2 className="text-lg font-semibold text-gray-300 mb-3 border-b border-white/10 pb-2">배경 없는 3D 그래픽 애니메이션 프롬프트 작성</h2>
                        <div className="space-y-3">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="checkbox" checked={removeBackground} onChange={e => setRemoveBackground(e.target.checked)} className="form-checkbox bg-gray-700 border-gray-600 text-purple-500 focus:ring-purple-600" />
                                <div className='flex items-center gap-1'><Square size={14} /><span>배경 제거 / Remove Background</span></div>
                            </label>
                            <button
                                onClick={handleOptimizeForTransparency}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
                            >
                                투명도를 위한 최적 프롬프트 / Optimize Prompt for Transparency
                            </button>
                        </div>
                    </div>
                </div>
                {/* Generate Button - Fixed at bottom of left panel */}
                <div className="flex-none pt-4 mt-2 space-y-3">
                    <button
                        onClick={handleAutoMagicGenerate}
                        disabled={isLoading}
                        className={`w - full font - bold py - 3 px - 4 rounded - xl flex items - center justify - center text - [15px] disabled: opacity - 50 disabled: cursor - not - allowed transition - all relative overflow - hidden group bg - gradient - to - r from - cyan - 600 / 50 via - purple - 600 / 50 to - pink - 600 / 50 border border - white / 20 hover: shadow - [0_0_25px_rgba(236, 72, 153, 0.5)]`}
                        title="단어 몇 개만 입력하면 AI가 프롬프트를 확장하고 시작 이미지를 생성하여 비디오까지 한 번에 완성합니다!"
                    >
                        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 blur-[5px]"></div>
                        {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Wand2 className="mr-2 group-hover:animate-bounce text-pink-300" />}
                        <span className="relative z-10 text-white font-sci-fi tracking-wider drop-shadow-md">✨ AI Auto-Magic Generate ✨</span>
                    </button>

                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className={`w - full font - bold py - 3 px - 4 rounded - xl flex items - center justify - center text - [15px] disabled: opacity - 50 disabled: cursor - not - allowed transition - all relative overflow - hidden group ${isProMode ? 'bg-purple-900/40 border border-purple-500/50 text-purple-100 hover:bg-purple-800/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]' :
                            prioritizeFreedom ? 'bg-teal-900/40 border border-teal-500/50 text-teal-100 hover:bg-teal-800/50 hover:shadow-[0_0_20px_rgba(20,184,166,0.4)]' :
                                'btn-glass'
                            }`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2 group-hover:animate-pulse" />}
                        <span className="relative z-10">{isProMode ? '프로 생성 (Veo 3.1 Pro)' : prioritizeFreedom ? '자유 생성 (Veo 3)' : '비디오 생성'}</span>
                    </button>
                </div>
            </div>
            <div className="w-[55%] flex flex-col p-4 space-y-3 overflow-hidden">
                <div className="flex-1 flex items-center justify-center bg-gray-900/50 rounded-lg border border-white/10 relative overflow-hidden">
                    {isLoading && <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm z-10"><Loader2 size={64} className="animate-spin text-purple-400" /><p className="mt-4 text-center text-lg font-semibold">{loadingMessage}</p></div>}
                    {error && <div className="text-red-400 text-center bg-red-900/50 p-4 rounded-lg m-4 max-h-[90%] overflow-y-auto"><p className="font-bold mb-2">오류 / Error</p>{error}</div>}
                    {generatedVideo && !isLoading && !error && (
                        <div className="w-full h-full p-2 relative group">
                            <video src={generatedVideo.url} controls autoPlay loop className="w-full h-full object-contain rounded-md" />
                            <a href={generatedVideo.url} download={`creator_studio_video_${generatedVideo.id}.mp4`} className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-purple-600 transition-all opacity-0 group-hover:opacity-100"><Download size={20} /></a>
                        </div>
                    )}
                    {!generatedVideo && !isLoading && !error && (
                        <div className="text-center text-gray-500">
                            <PlayCircle size={80} className="mx-auto mb-4" />
                            <p>결과물이 여기에 표시됩니다. / Generation result will appear here.</p>
                        </div>
                    )}
                </div>
                <div className="h-48 flex flex-col bg-gray-900/50 rounded-lg border border-white/10 overflow-hidden">
                    <h2 className="text-md font-semibold text-gray-300 p-2 border-b border-white/10">📜 히스토리 / History</h2>
                    <div className="flex-1 overflow-x-auto p-2">
                        {Array.isArray(videoHistory) && videoHistory.length > 0 ? (
                            <div className="flex space-x-3 h-full">
                                {videoHistory.map(item => (
                                    <div key={item.id} className="relative group aspect-video h-full flex-shrink-0" onClick={() => loadFromHistory(item)}>
                                        <img src={historyThumbnails[item.id]} alt={item.prompt} className="w-full h-full object-cover rounded-md cursor-pointer bg-gray-800" />
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                                            <p className="text-xs text-white text-center line-clamp-3">{item.prompt}</p>
                                        </div>
                                        <button onClick={(e) => { e.stopPropagation(); deleteFromHistory(item.id); }} className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"><Trash2 size={14} /></button>
                                    </div>
                                ))}
                            </div>
                        ) : (<p className="text-gray-500 text-sm text-center mt-4">생성된 비디오가 없습니다.</p>)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoStudio;
