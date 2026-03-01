
import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { ImageHistoryItem, ImageMode, CheatKey, ComboTip } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { generateImage, editImage, generateImageWithImagen, variationsImage } from '../../services/geminiService';
import { getBlob, setBlob, deleteBlob } from '../../services/dbService';
import {
    comboTips,
    cheatKeysData,
    masterPromptTemplate,
    sciFiFlashPromptTemplate,
    closeupPromptTemplate,
    ruinCityWomanPrompt,
    backgroundFocusPromptTemplate,
    sciFiPhotoShootPrompt,
    sciFiPhotoShootZippedPrompt,
    sciFiPhotoShootZippedWongKarWaiPrompt,
    unrealMarketPrompt,
    unrealTavernPrompt,
    villeneuveDeakinsPrompt,
    rainyCafePrompt,
    blacksmithWatchPrompt,
    blacksmithSleepPrompt,
    pixarAnimationPrompt,
    winterStreetFashionPrompt,
    winterNightMoodPrompt,
    winterLuxuryFashionPrompt,
    goldenHourBeachPrompt,
    goldenHourCafePrompt,
    rainyWindowSidePrompt,
    goldenHourWindowFrontPrompt,
    snowyWindowFrontPrompt,
    survivorWhiteShirtPrompt,
    survivorVehiclePrompt,
    survivorScoutCapPrompt,
    christmasLivingRoomPrompt,
    baseAllInOnePrompt,
    baseAllInOneCuaronPrompt,
    outpaintAutumnParkPrompt,
    outpaintCafeConversationPrompt,
    pojangmachaPrompt
} from './ImageStudioData';
import Lightbox from '../Lightbox';
import { v4 as uuidv4 } from 'uuid';
import { Image as ImageIcon, Sparkles, Paperclip, Download, Trash2, Loader2, Wand2, RefreshCw, X, ChevronUp, ChevronDown, ShieldOff, Eye, Palmtree, Square, Info, User, Mountain, Paintbrush, LayoutTemplate, Target, Shield, Map as MapIcon, Crosshair, Camera, Library, Tent, Beer, Film, CloudRain, Hammer, Moon, Gamepad, Snowflake, ShoppingBag, Star, Sunset, Tv, Eraser, Truck, Coffee, Search, FileText, Scaling, Scan, ArrowUp, Layers } from 'lucide-react';
import { HarmCategory, HarmBlockThreshold, GenerateContentResponse } from '@google/genai';

interface ImageStudioProps {
    setApiKeyModalOpen: (isOpen: boolean) => void;
}

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
};

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error('Failed to convert blob to base64'));
            }
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

const DEFAULT_PROMPT_TEMPLATE = `[대상: ], [외형: ], [의상: ], [행동/자세: ], [표정/감정: ],
8K UHD, CGI & VFX, Intricate Details, Insanely Detailed, Hyper-realistic face, Lifelike skin Texture, Unreal Engine 5, Octane Render, `;

export const ImageStudio: React.FC<ImageStudioProps> = ({ setApiKeyModalOpen }) => {
    const [historyItems, setHistoryItems] = useLocalStorage<ImageHistoryItem[]>('imageHistory', []);
    const [prompt, setPrompt] = useState(DEFAULT_PROMPT_TEMPLATE);
    const [negativePrompt, setNegativePrompt] = useState('');
    const [mode, setMode] = useState<ImageMode>('Generate');
    const [aspectRatio, setAspectRatio] = useState('9:16');
    const [imageResolution, setImageResolution] = useState('1K');
    const [activeCheatKeys, setActiveCheatKeys] = useState<string[]>([]);
    const [originalImage, setOriginalImage] = useState<{ file: File; url: string; id: string } | null>(null);
    const [characterReference, setCharacterReference] = useState<{ file: File; url: string; id: string } | null>(null);
    const [backgroundReference, setBackgroundReference] = useState<{ file: File; url: string; id: string } | null>(null);
    const [templateReference, setTemplateReference] = useState<{ file: File; url: string; id: string } | null>(null);
    const [generatedImage, setGeneratedImage] = useState<{ url: string; id: string } | null>(null);
    const [lightboxImageUrl, setLightboxImageUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [historyImages, setHistoryImages] = useState<Record<string, string>>({});
    const [noGuard, setNoGuard] = useState(false);
    const [enhanceBackground, setEnhanceBackground] = useState(false);
    const [removeBackground, setRemoveBackground] = useState(false);
    const [isProMode, setIsProMode] = useState(false);
    const [isInpaintMode, setIsInpaintMode] = useState(false);
    const [brushSize, setBrushSize] = useState(30);
    const [cheatKeySearch, setCheatKeySearch] = useState('');
    const [showMoveObjectGuide, setShowMoveObjectGuide] = useState(false);
    const [isSignatureCollectionsOpen, setIsSignatureCollectionsOpen] = useState(false);
    const [isBaseTemplatesOpen, setIsBaseTemplatesOpen] = useState(false);
    const [isOutpaintTemplatesOpen, setIsOutpaintTemplatesOpen] = useState(false);
    const [isCheatKeysOpen, setIsCheatKeysOpen] = useState(true);
    const [isHistoryOpen, setIsHistoryOpen] = useState(true);
    const [changeIntensity, setChangeIntensity] = useState(0.5);
    const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

    const flatCheatKeyMap = useMemo(() => {
        const map = new Map<string, CheatKey>();
        Object.values(cheatKeysData).flat().forEach(key => {
            map.set(key.id, key);
        });
        return map;
    }, []);

    useEffect(() => {
        const urls: Record<string, string> = {};
        const loadHistoryImages = async () => {
            if (!Array.isArray(historyItems)) return;
            for (const item of historyItems) {
                if (item.generatedImageId) {
                    try {
                        const blob = await getBlob(item.generatedImageId);
                        if (blob) {
                            urls[item.id] = URL.createObjectURL(blob);
                        }
                    } catch (e) { console.error(`Failed to load history image ${item.generatedImageId}`, e); }
                }
            }
            setHistoryImages(urls);
        };
        loadHistoryImages();

        return () => {
            Object.values(urls).forEach(URL.revokeObjectURL);
        };
    }, [historyItems]);

    useEffect(() => {
        if (mode !== 'Edit') {
            setIsInpaintMode(false);
        }
    }, [mode]);

    useEffect(() => {
        if (mode === 'Edit' && isInpaintMode && originalImage) {
            setupInpaintCanvas(originalImage.url);
        }
    }, [mode, isInpaintMode, originalImage]);

    const setupInpaintCanvas = (imageUrl: string) => {
        const displayCanvas = displayCanvasRef.current;
        const maskCanvas = maskCanvasRef.current;
        if (!displayCanvas || !maskCanvas) return;

        const dpr = window.devicePixelRatio || 1;
        const image = new Image();
        image.crossOrigin = "anonymous";
        image.src = imageUrl;
        image.onload = () => {
            requestAnimationFrame(() => {
                const container = displayCanvas.parentElement;
                if (!container) return;

                const containerWidth = container.clientWidth;
                const containerHeight = container.clientHeight;

                if (containerWidth === 0 || containerHeight === 0) return;

                const imageAspectRatio = image.width / image.height;
                const containerAspectRatio = containerWidth / containerHeight;

                let canvasWidth, canvasHeight;
                if (imageAspectRatio > containerAspectRatio) {
                    canvasWidth = containerWidth;
                    canvasHeight = containerWidth / imageAspectRatio;
                } else {
                    canvasHeight = containerHeight;
                    canvasWidth = containerHeight * imageAspectRatio;
                }

                [displayCanvas, maskCanvas].forEach(canvas => {
                    canvas.style.width = `${canvasWidth}px`;
                    canvas.style.height = `${canvasHeight}px`;
                    canvas.width = canvasWidth * dpr;
                    canvas.height = canvasHeight * dpr;
                    const ctx = canvas.getContext('2d');
                    ctx?.scale(dpr, dpr);
                });

                const displayCtx = displayCanvas.getContext('2d');
                displayCtx?.drawImage(image, 0, 0, canvasWidth, canvasHeight);

                const maskCtx = maskCanvas.getContext('2d');
                if (maskCtx) {
                    maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
                }
            });
        };
    };

    const getCanvasCoordinates = (e: React.MouseEvent) => {
        const canvas = maskCanvasRef.current;
        if (!canvas) return null;
        const rect = canvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    const startDrawing = (e: React.MouseEvent) => {
        if (mode !== 'Edit' || !isInpaintMode) return;
        isDrawingRef.current = true;
        const coords = getCanvasCoordinates(e);
        if (coords) lastPositionRef.current = coords;
        draw(e);
    };

    const draw = (e: React.MouseEvent) => {
        if (!isDrawingRef.current || mode !== 'Edit' || !isInpaintMode) return;
        const canvas = maskCanvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        const coords = getCanvasCoordinates(e);
        if (!coords || !lastPositionRef.current) return;

        ctx.beginPath();
        ctx.moveTo(lastPositionRef.current.x, lastPositionRef.current.y);
        ctx.lineTo(coords.x, coords.y);
        ctx.strokeStyle = 'rgba(255, 0, 0, 0.5)';
        ctx.lineWidth = brushSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        lastPositionRef.current = coords;
    };

    const stopDrawing = () => {
        isDrawingRef.current = false;
        lastPositionRef.current = null;
    };

    const handleImageUpload = useCallback(async (file: File | null, type: 'original' | 'character' | 'background' | 'template') => {
        if (!file) return;

        const imageId = uuidv4();
        await setBlob(imageId, file);
        const imageUrl = URL.createObjectURL(file);
        const imageState = { file, url: imageUrl, id: imageId };

        const isNewImageBasedMode = ['Edit', 'Variations', 'Reference', 'Outpaint'].includes(mode) && (type === 'original' || type === 'character');
        if (isNewImageBasedMode) {
            if (type === 'original') {
                if (mode === 'Outpaint') {
                    setPrompt('Fill the missing background to match the original image seamlessly. High resolution, 8k.');
                } else {
                    setPrompt('');
                }
                setNegativePrompt('');
                setActiveCheatKeys([]);
                setEnhanceBackground(false);
                setRemoveBackground(false);
            }
        }

        switch (type) {
            case 'original':
                setOriginalImage(imageState);
                setGeneratedImage(null);
                break;
            case 'character':
                setCharacterReference(imageState);
                break;
            case 'background':
                setBackgroundReference(imageState);
                break;
            case 'template':
                setTemplateReference(imageState);
                break;
        }
    }, [mode]);

    const prepareOutpaintingData = async (imageUrl: string, targetAspectRatio: string): Promise<{ imagePart: any, maskPart: any }> => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = async () => {
                const [targetW, targetH] = targetAspectRatio.split(':').map(Number);
                const targetRatio = targetW / targetH;
                const originalRatio = img.width / img.height;

                let newWidth, newHeight;
                if (targetRatio > originalRatio) {
                    newHeight = img.height;
                    newWidth = img.height * targetRatio;
                } else {
                    newWidth = img.width;
                    newHeight = img.width / targetRatio;
                }

                const canvas = document.createElement('canvas');
                canvas.width = newWidth;
                canvas.height = newHeight;
                const ctx = canvas.getContext('2d');
                if (!ctx) return reject(new Error("Failed to get context"));

                ctx.clearRect(0, 0, newWidth, newHeight);
                const x = (newWidth - img.width) / 2;
                const y = (newHeight - img.height) / 2;
                ctx.drawImage(img, x, y);
                const imageBase64 = canvas.toDataURL('image/png').split(',')[1];

                ctx.globalCompositeOperation = 'source-over';
                ctx.fillStyle = 'white';
                ctx.fillRect(0, 0, newWidth, newHeight);
                ctx.fillStyle = 'black';
                ctx.fillRect(x, y, img.width, img.height);
                const maskBase64 = canvas.toDataURL('image/png').split(',')[1];

                resolve({
                    imagePart: { inlineData: { data: imageBase64, mimeType: 'image/png' } },
                    maskPart: { inlineData: { data: maskBase64, mimeType: 'image/png' } }
                });
            };
            img.onerror = reject;
            img.src = imageUrl;
        });
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);

        let finalPrompt = "";
        let currentModel: string;

        if (mode === 'Generate') {
            currentModel = isProMode ? 'imagen-4.0-generate-001' : 'gemini-2.5-flash-image';
        } else if (mode === 'Outpaint') {
            currentModel = 'gemini-3-pro-image-preview';
        } else {
            currentModel = isProMode ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';
        }

        if (currentModel === 'gemini-3-pro-image-preview' || currentModel === 'imagen-4.0-generate-001') {
            if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
                try {
                    const hasKey = await window.aistudio.hasSelectedApiKey();
                    if (!hasKey) {
                        setApiKeyModalOpen(true);
                        setIsLoading(false);
                        return;
                    }
                } catch (error) {
                    console.error("Error checking for API key:", error);
                }
            }
        }

        if (negativePrompt.trim() && currentModel !== 'imagen-4.0-generate-001' && mode !== 'Outpaint') {
            finalPrompt += `(Avoid these elements: ${negativePrompt.trim()}. Do not include them in the final image.) `;
        }
        finalPrompt += prompt;

        try {
            if (enhanceBackground) finalPrompt += ', stunning high-detail background, masterpiece environment';
            if (removeBackground && mode !== 'Outpaint' && currentModel !== 'imagen-4.0-generate-001') finalPrompt += ", transparent background, isolated subject, alpha channel style";

            // Optimized Safety Settings: Always include BLOCK_ONLY_HIGH even when guard is on to prevent false positives
            const threshold = noGuard ? HarmBlockThreshold.BLOCK_NONE : HarmBlockThreshold.BLOCK_ONLY_HIGH;
            const safetySettings = [
                { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold },
                { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold },
                { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold },
                { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold },
                { category: HarmCategory.HARM_CATEGORY_CIVIC_INTEGRITY, threshold }
            ];

            let response: GenerateContentResponse | any;
            let originalImageId: string | undefined = undefined;
            let characterReferenceImageId: string | undefined = undefined;
            let backgroundReferenceImageId: string | undefined = undefined;
            let templateReferenceImageId: string | undefined = undefined;

            if (mode === 'Outpaint' && originalImage) {
                const { imagePart, maskPart } = await prepareOutpaintingData(originalImage.url, aspectRatio);
                originalImageId = originalImage.id;
                finalPrompt += " (Seamlessly expand the background to match the style of the original image.)";

                let refImagePart: { inlineData: { data: string, mimeType: string } } | undefined = undefined;
                if (characterReference) {
                    const refBase64 = await fileToBase64(characterReference.file);
                    refImagePart = { inlineData: { data: refBase64, mimeType: characterReference.file.type } };
                    characterReferenceImageId = characterReference.id;
                }

                const configForOutpaint = {
                    imageConfig: {
                        aspectRatio: aspectRatio,
                        imageSize: imageResolution
                    }
                };
                response = await editImage(finalPrompt, imagePart, configForOutpaint, safetySettings, refImagePart, maskPart, currentModel);
            }
            else if (currentModel === 'imagen-4.0-generate-001') {
                response = await generateImageWithImagen(finalPrompt, negativePrompt, { aspectRatio }, safetySettings);
            } else {
                const imageParts: { inlineData: { data: string, mimeType: string } }[] = [];
                if (mode === 'Reference') {
                    if (characterReference) {
                        const charBase64 = await fileToBase64(characterReference.file);
                        imageParts.push({ inlineData: { data: charBase64, mimeType: characterReference.file.type } });
                        characterReferenceImageId = characterReference.id;
                    }
                    if (backgroundReference) {
                        const bgBase64 = await fileToBase64(backgroundReference.file);
                        imageParts.push({ inlineData: { data: bgBase64, mimeType: backgroundReference.file.type } });
                        backgroundReferenceImageId = backgroundReference.id;
                    }
                    if (templateReference) {
                        const templateBase64 = await fileToBase64(templateReference.file);
                        imageParts.push({ inlineData: { data: templateBase64, mimeType: templateReference.file.type } });
                        templateReferenceImageId = templateReference.id;
                    }
                    response = await generateImage(finalPrompt, { aspectRatio }, safetySettings, imageParts, currentModel);
                }
                else if ((mode === 'Edit' || mode === 'Variations' || mode === 'Upscale') && originalImage) {
                    const base64 = await fileToBase64(originalImage.file);
                    const imagePart = { inlineData: { data: base64, mimeType: originalImage.file.type } };
                    originalImageId = originalImage.id;

                    if (mode === 'Edit' && isInpaintMode) {
                        const maskCanvas = maskCanvasRef.current;
                        if (!maskCanvas) throw new Error("Mask canvas missing");
                        const processedMaskCanvas = document.createElement('canvas');
                        processedMaskCanvas.width = maskCanvas.width;
                        processedMaskCanvas.height = maskCanvas.height;
                        const pCtx = processedMaskCanvas.getContext('2d');
                        if (!pCtx) throw new Error("Canvas context error");

                        const imgData = maskCanvas.getContext('2d')?.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
                        if (imgData) {
                            const data = imgData.data;
                            for (let i = 0; i < data.length; i += 4) {
                                if (data[i + 3] > 0) { data[i] = 255; data[i + 1] = 255; data[i + 2] = 255; data[i + 3] = 255; }
                                else { data[i + 3] = 0; }
                            }
                            pCtx.putImageData(imgData, 0, 0);
                        }
                        const maskBlob = await new Promise<Blob | null>(resolve => processedMaskCanvas.toBlob(resolve, 'image/png'));
                        if (!maskBlob) throw new Error("Mask blob error");
                        const maskBase64 = await blobToBase64(maskBlob);
                        const maskPart = { inlineData: { data: maskBase64, mimeType: 'image/png' } };
                        response = await editImage(finalPrompt, imagePart, { aspectRatio }, safetySettings, undefined, maskPart, currentModel);
                    } else if (mode === 'Variations') {
                        response = await variationsImage(finalPrompt, imagePart, { aspectRatio }, safetySettings, currentModel);
                    } else {
                        response = await editImage(finalPrompt, imagePart, { aspectRatio }, safetySettings, undefined, undefined, currentModel);
                    }
                } else {
                    response = await generateImage(finalPrompt, { aspectRatio }, safetySettings, undefined, currentModel);
                }
            }

            let imagePartData: { data: string, mimeType: string } | undefined | null = null;
            if (response && 'generatedImages' in response) {
                if (response.generatedImages && response.generatedImages.length > 0) {
                    const generatedImage = response.generatedImages[0];
                    if (generatedImage?.image?.imageBytes) {
                        imagePartData = { data: generatedImage.image.imageBytes, mimeType: 'image/png' };
                    }
                }
            } else if (response) {
                imagePartData = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData;
            }

            if (!imagePartData?.data) {
                let blockReason = 'Safety Filter / Policy Block';
                if (response && 'candidates' in response) {
                    const rating = response.candidates?.[0]?.safetyRatings?.find(r => r.blocked);
                    if (rating) blockReason = `${rating.category} (Threshold: ${rating.probability})`;
                }
                throw new Error(`이미지 생성 차단됨 (이유: ${blockReason}). 프롬프트를 더 구체적이고 안전한 단어로 수정하거나 '가드 해제'를 활성화하세요.`);
            }

            const imageBlob = await fetch(`data:${imagePartData.mimeType};base64,${imagePartData.data}`).then(res => res.blob());
            const imageId = uuidv4();
            await setBlob(imageId, imageBlob);

            const newHistoryItem: ImageHistoryItem = {
                id: uuidv4(),
                prompt: prompt,
                generatedImageId: imageId,
                originalImageId,
                characterReferenceImageId,
                backgroundReferenceImageId,
                templateReferenceImageId,
                settings: {
                    mode, aspectRatio, activeCheatKeys, noGuard, enhanceBackground, removeBackground, creativity: changeIntensity, isProMode, isInpaintMode,
                    imageResolution
                },
            };
            setHistoryItems(prev => [newHistoryItem, ...(Array.isArray(prev) ? prev : [])].slice(0, 50));
            const url = URL.createObjectURL(imageBlob);
            setGeneratedImage({ url, id: imageId });
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "An unknown error occurred during generation.");
        } finally {
            setIsLoading(false);
        }
    };

    const loadFromHistory = async (item: ImageHistoryItem) => {
        setPrompt(item.prompt);
        setMode(item.settings.mode);
        setAspectRatio(item.settings.aspectRatio);
        setImageResolution(item.settings.imageResolution ?? '1K');
        setActiveCheatKeys(item.settings.activeCheatKeys);
        setNoGuard(item.settings.noGuard);
        setEnhanceBackground(item.settings.enhanceBackground);
        setRemoveBackground(item.settings.removeBackground);
        setIsProMode(item.settings.isProMode ?? false);
        setIsInpaintMode(item.settings.isInpaintMode ?? false);
        setChangeIntensity(item.settings.creativity ?? 0.5);
        if (generatedImage?.url) URL.revokeObjectURL(generatedImage.url);
        const loadImage = async (id: string | undefined, setter: Function) => {
            if (id) {
                const blob = await getBlob(id);
                if (blob) {
                    const file = new File([blob], `history_image_${id}`, { type: blob.type });
                    setter({ file, url: URL.createObjectURL(blob), id });
                    return;
                }
            }
            setter(null);
        };
        await loadImage(item.originalImageId, setOriginalImage);
        await loadImage(item.characterReferenceImageId, setCharacterReference);
        await loadImage(item.backgroundReferenceImageId, setBackgroundReference);
        await loadImage(item.templateReferenceImageId, setTemplateReference);
        await loadImage(item.generatedImageId, (img: any) => setGeneratedImage(img ? { url: img.url, id: img.id } : null));
    };

    const deleteFromHistory = async (id: string) => {
        if (!Array.isArray(historyItems)) return;
        const itemToDelete = historyItems.find(item => item.id === id);
        if (itemToDelete) {
            await deleteBlob(itemToDelete.generatedImageId);
            if (itemToDelete.originalImageId) await deleteBlob(itemToDelete.originalImageId);
            if (itemToDelete.characterReferenceImageId) await deleteBlob(itemToDelete.characterReferenceImageId);
            if (itemToDelete.backgroundReferenceImageId) await deleteBlob(itemToDelete.backgroundReferenceImageId);
            if (itemToDelete.templateReferenceImageId) await deleteBlob(itemToDelete.templateReferenceImageId);
        }
        setHistoryItems(prev => (Array.isArray(prev) ? prev.filter(item => item.id !== id) : []));
    };

    const toggleCheatKey = (id: string) => {
        const keyData = flatCheatKeyMap.get(id);
        if (!keyData) return;
        const keyPrompt = keyData.prompt.trim();
        const isActive = activeCheatKeys.includes(id);
        let newActiveKeys = [...activeCheatKeys];
        let newPrompt = prompt;
        if (isActive) {
            newActiveKeys = newActiveKeys.filter(k => k !== id);
            newPrompt = prompt.replace(keyPrompt, '');
            newPrompt = newPrompt.split(',').map(p => p.trim()).filter(p => p).join(', ');
        } else {
            if (keyData.aspectRatioGroup) {
                const otherCameraKeyId = newActiveKeys.find(activeId => {
                    const activeKeyData = flatCheatKeyMap.get(activeId);
                    return activeKeyData && activeKeyData.aspectRatioGroup;
                });
                if (otherCameraKeyId) {
                    const otherCameraKeyData = flatCheatKeyMap.get(otherCameraKeyId);
                    newActiveKeys = newActiveKeys.filter(k => k !== otherCameraKeyId);
                    if (otherCameraKeyData) {
                        let tempPrompt = newPrompt.replace(otherCameraKeyData.prompt.trim(), '');
                        newPrompt = tempPrompt.split(',').map(p => p.trim()).filter(p => p).join(', ');
                    }
                }
                setAspectRatio(keyData.aspectRatioGroup);
            }
            newActiveKeys.push(id);
            newPrompt = newPrompt.trim() ? `${newPrompt.trim()}, ${keyPrompt}` : keyPrompt;
        }
        setActiveCheatKeys(newActiveKeys);
        setPrompt(newPrompt);
    };

    const togglePromptTemplate = (templateContent: string) => {
        if (prompt.includes(templateContent)) {
            setPrompt(prev => prev.replace(templateContent, '').replace(/,\s*$/, '').trim());
        } else {
            setPrompt(prev => {
                const separator = prev.trim().length > 0 ? ', ' : '';
                return prev.trim() + separator + templateContent;
            });
        }
    };

    const filteredCheatKeys = useMemo(() => {
        if (!cheatKeySearch) return cheatKeysData;
        const lowerCaseSearch = cheatKeySearch.toLowerCase();
        const filtered: typeof cheatKeysData = {};
        for (const category in cheatKeysData) {
            const keys = cheatKeysData[category as keyof typeof cheatKeysData].filter(
                key => key.label.toLowerCase().includes(lowerCaseSearch) || key.description.toLowerCase().includes(lowerCaseSearch)
            );
            if (keys.length > 0) {
                filtered[category] = keys;
            }
        }
        return filtered;
    }, [cheatKeySearch]);

    const toggleCategory = (category: string) => {
        setExpandedCategories(prev => prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]);
    };

    const fileInputRef = useRef<HTMLInputElement>(null);
    const characterRefInputRef = useRef<HTMLInputElement>(null);
    const backgroundRefInputRef = useRef<HTMLInputElement>(null);
    const templateRefInputRef = useRef<HTMLInputElement>(null);
    const displayCanvasRef = useRef<HTMLCanvasElement>(null);
    const maskCanvasRef = useRef<HTMLCanvasElement>(null);
    const isDrawingRef = useRef(false);
    const lastPositionRef = useRef<{ x: number; y: number } | null>(null);

    return (
        <div className="flex h-full bg-transparent overflow-hidden gap-4">
            <Lightbox imageUrl={lightboxImageUrl} onClose={() => setLightboxImageUrl(null)} />
            {showMoveObjectGuide && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center z-50 p-4" onClick={() => setShowMoveObjectGuide(false)}>
                    <div className="bg-gray-900/80 border border-purple-500/50 rounded-2xl p-8 max-w-2xl text-left shadow-2xl shadow-purple-500/20" onClick={e => e.stopPropagation()}>
                        <h2 className="text-2xl font-bold mb-4 text-purple-300 flex items-center"><Paintbrush className="mr-3" /> 객체 이동 가이드 / Move Object Guide</h2>
                        <p className="text-gray-300 mb-4">인페인트 모드는 이미지의 특정 부분만 수정하는 강력한 기능입니다.</p>
                        <ol className="list-decimal list-inside space-y-3 text-gray-200">
                            <li><span className="font-semibold">영역 지정:</span> 새로운 위치를 브러시로 칠하세요.</li>
                            <li><span className="font-semibold">프롬프트 작성:</span> 나타날 대상을 묘사하세요.</li>
                            <li><span className="font-semibold">생성:</span> 버튼을 눌러 확인하세요.</li>
                        </ol>
                        <button onClick={() => setShowMoveObjectGuide(false)} className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition-all">확인</button>
                    </div>
                </div>
            )}

            <div className="w-[45%] flex flex-col space-y-4 overflow-hidden">
                <div className="flex-none grid grid-cols-3 sm:grid-cols-6 gap-2 bg-slate-900/50 p-2 rounded-xl border border-white/5 shadow-inner">
                    {(['Generate', 'Edit', 'Variations', 'Upscale', 'Reference', 'Outpaint'] as ImageMode[]).map(m =>
                        <button key={m} onClick={() => setMode(m)} className={`px-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex flex-col items-center justify-center ${mode === m ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]' : 'bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 border border-transparent'}`}>
                            {m === 'Outpaint' && <Scaling size={16} className={`mb-1 ${mode === m ? 'text-cyan-300 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]' : ''}`} />}
                            {m === 'Generate' && <Wand2 size={16} className={`mb-1 ${mode === m ? 'text-cyan-300 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]' : ''}`} />}
                            {m === 'Edit' && <Paintbrush size={16} className={`mb-1 ${mode === m ? 'text-cyan-300 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]' : ''}`} />}
                            {m === 'Variations' && <Scan size={16} className={`mb-1 ${mode === m ? 'text-cyan-300 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]' : ''}`} />}
                            {m === 'Upscale' && <ArrowUp size={16} className={`mb-1 ${mode === m ? 'text-cyan-300 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]' : ''}`} />}
                            {m === 'Reference' && <Library size={16} className={`mb-1 ${mode === m ? 'text-cyan-300 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]' : ''}`} />}
                            {m}
                        </button>
                    )}
                </div>

                <div className="flex-1 flex flex-col space-y-4 overflow-y-auto pr-2 -mr-2 custom-scrollbar">
                    <div className="p-4 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md">
                        <div className="mb-3 bg-slate-800/40 rounded-lg border border-white/5 overflow-hidden">
                            <button onClick={() => setIsSignatureCollectionsOpen(!isSignatureCollectionsOpen)} className="w-full flex justify-between items-center p-3 text-sm font-semibold text-cyan-300 hover:bg-white/5 transition-colors">
                                <div className="flex items-center"><Library className="mr-2" size={16} /> <span>Signature Collections</span></div>
                                {isSignatureCollectionsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>
                            {isSignatureCollectionsOpen && (
                                <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/5">
                                    <button onClick={() => setPrompt(masterPromptTemplate)} className="w-full btn-glass p-2 text-xs hover:scale-105 transition-transform">Unreal 5 Cinematic</button>
                                    <button onClick={() => setPrompt(sciFiFlashPromptTemplate)} className="w-full bg-purple-900/30 border border-purple-500/30 text-purple-200 hover:bg-purple-800/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] rounded-lg p-2 text-xs hover:scale-105 transition-all">Flash Animation</button>
                                </div>
                            )}
                        </div>
                        <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Enter prompt..." rows={6} className="input-glass w-full p-3 font-mono text-sm leading-relaxed" />
                        {mode !== 'Outpaint' && <textarea value={negativePrompt} onChange={e => setNegativePrompt(e.target.value)} placeholder="Avoid these elements (e.g. blurry, ugly)..." rows={1} className="input-glass w-full p-2 mt-2 font-mono text-sm" />}
                    </div>

                    {(mode !== 'Generate') && (
                        <div className="p-4 bg-gray-900/50 rounded-lg border border-white/10">
                            {mode === 'Reference' ? (
                                <div className="grid grid-cols-3 gap-3">
                                    <div onClick={() => characterRefInputRef.current?.click()} className="cursor-pointer h-28 bg-gray-800/70 rounded-lg border-2 border-dashed border-gray-600 flex flex-col items-center justify-center relative">
                                        <input type="file" ref={characterRefInputRef} className="hidden" onChange={e => handleImageUpload(e.target.files?.[0] || null, 'character')} accept="image/*" />
                                        {characterReference ? <img src={characterReference.url} className="h-full w-full object-contain p-1" /> : <p className="text-xs text-gray-400">Character Ref</p>}
                                    </div>
                                    <div onClick={() => backgroundRefInputRef.current?.click()} className="cursor-pointer h-28 bg-gray-800/70 rounded-lg border-2 border-dashed border-gray-600 flex flex-col items-center justify-center relative">
                                        <input type="file" ref={backgroundRefInputRef} className="hidden" onChange={e => handleImageUpload(e.target.files?.[0] || null, 'background')} accept="image/*" />
                                        {backgroundReference ? <img src={backgroundReference.url} className="h-full w-full object-contain p-1" /> : <p className="text-xs text-gray-400">Background Ref</p>}
                                    </div>
                                    <div onClick={() => templateRefInputRef.current?.click()} className="cursor-pointer h-28 bg-gray-800/70 rounded-lg border-2 border-dashed border-gray-600 flex flex-col items-center justify-center relative">
                                        <input type="file" ref={templateRefInputRef} className="hidden" onChange={e => handleImageUpload(e.target.files?.[0] || null, 'template')} accept="image/*" />
                                        {templateReference ? <img src={templateReference.url} className="h-full w-full object-contain p-1" /> : <p className="text-xs text-gray-400">Template Ref</p>}
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <div onClick={() => fileInputRef.current?.click()} className="cursor-pointer h-28 bg-gray-800/70 rounded-lg border-2 border-dashed border-gray-600 flex flex-col items-center justify-center relative">
                                        <input type="file" ref={fileInputRef} className="hidden" onChange={e => handleImageUpload(e.target.files?.[0] || null, 'original')} accept="image/*" />
                                        {originalImage ? <img src={originalImage.url} className="h-full w-full object-contain p-1" /> : <p className="text-sm text-gray-400">Image Upload</p>}
                                    </div>
                                    {mode === 'Edit' && (
                                        <label className="flex items-center space-x-2 cursor-pointer bg-gray-800/50 p-2 rounded-lg border border-gray-600">
                                            <input type="checkbox" checked={isInpaintMode} onChange={e => { setIsInpaintMode(e.target.checked); if (e.target.checked) setShowMoveObjectGuide(true); }} className="form-checkbox text-purple-600" />
                                            <span className="text-sm font-semibold">🖌️ 인페인트 (부분 수정)</span>
                                        </label>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    <div className="p-4 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md">
                        <h2 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider font-sci-fi flex items-center"><Layers className="mr-2" size={16} /> Settings</h2>
                        <div className="space-y-4">
                            <select value={aspectRatio} onChange={e => setAspectRatio(e.target.value)} className="input-glass w-full p-2 text-sm appearance-none">
                                <option value="9:16">9:16 (Portrait)</option>
                                <option value="16:9">16:9 (Landscape)</option>
                                <option value="1:1">1:1 (Square)</option>
                            </select>
                            <div className="space-y-2">
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input type="checkbox" checked={noGuard} onChange={e => setNoGuard(e.target.checked)} className="form-checkbox bg-slate-800 border-white/10 text-cyan-500 focus:ring-cyan-500 rounded" />
                                    <span className="flex items-center gap-2 text-sm text-slate-300 group-hover:text-cyan-300 transition-colors"><ShieldOff size={14} /> 가드 해제 / Guard Off</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer group">
                                    <input type="checkbox" checked={isProMode} onChange={e => setIsProMode(e.target.checked)} className="form-checkbox bg-slate-800 border-white/10 text-purple-500 focus:ring-purple-500 rounded" />
                                    <span className={`text-sm transition-colors ${isProMode ? 'text-purple-400 font-bold drop-shadow-[0_0_5px_rgba(168,85,247,0.5)]' : 'text-slate-300 group-hover:text-purple-300'}`}>프로 모드 ({mode === 'Generate' ? 'Imagen 4' : 'Gemini 3 Pro'})</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex-none pt-4">
                    <button onClick={handleGenerate} disabled={isLoading} className="w-full btn-glass py-3 px-4 flex items-center justify-center text-lg relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/0 via-cyan-400/20 to-cyan-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2 text-cyan-300 group-hover:animate-pulse" />}
                        <span className="relative z-10">{isLoading ? '생성 중...' : '이미지 생성'}</span>
                    </button>
                </div>
            </div>

            <div className="w-[55%] flex flex-col p-4 space-y-3 overflow-y-auto custom-scrollbar">
                <div className="w-full min-h-[500px] flex items-center justify-center bg-gray-900/50 rounded-lg border border-white/10 relative overflow-hidden"
                    onMouseDown={startDrawing} onMouseMove={draw} onMouseUp={stopDrawing} onMouseLeave={stopDrawing}
                >
                    {isLoading && <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm z-10"><Loader2 size={64} className="animate-spin text-purple-400" /><p className="mt-4">AI가 이미지를 생성하고 있습니다...</p></div>}
                    {error && <div className="text-red-400 text-center bg-red-900/50 p-4 rounded-lg m-4 overflow-y-auto max-h-[90%]"><p className="font-bold mb-2">Error</p>{error}</div>}
                    {generatedImage && !isLoading && !error && <img src={generatedImage.url} className="w-full h-full object-contain rounded-md" onClick={() => setLightboxImageUrl(generatedImage.url)} />}
                    {mode === 'Edit' && isInpaintMode && originalImage && (
                        <div className="relative w-full h-full flex items-center justify-center select-none">
                            <canvas ref={displayCanvasRef} className="absolute max-w-full max-h-full object-contain pointer-events-none" />
                            <canvas ref={maskCanvasRef} className="absolute max-w-full max-h-full object-contain cursor-crosshair" />
                        </div>
                    )}
                </div>

                <div className="flex flex-col bg-gray-900/50 rounded-lg border border-white/10 overflow-hidden shrink-0">
                    <button onClick={() => setIsCheatKeysOpen(!isCheatKeysOpen)} className="w-full flex justify-between items-center p-2 text-md font-semibold text-gray-300 border-b border-white/10">
                        <span>🪄 치트키 / Cheat Keys</span> {isCheatKeysOpen ? <ChevronUp /> : <ChevronDown />}
                    </button>
                    {isCheatKeysOpen && (
                        <div className="p-2 space-y-2">
                            <input type="text" placeholder="Search keys..." value={cheatKeySearch} onChange={e => setCheatKeySearch(e.target.value)} className="w-full bg-gray-800/70 p-2 rounded-md border border-gray-700" />
                            {Object.entries(filteredCheatKeys).map(([category, keys]) => (
                                <div key={category}>
                                    <button onClick={() => toggleCategory(category)} className="w-full flex justify-between p-1 hover:bg-white/5 text-xs text-purple-300">{category}</button>
                                    {(expandedCategories.includes(category) || cheatKeySearch) && (
                                        <div className="flex flex-wrap gap-1 mt-1 pl-2">
                                            {(keys as CheatKey[]).map(key => (
                                                <button key={key.id} onClick={() => toggleCheatKey(key.id)} className={`px-2 py-1 text-[10px] rounded-full border ${activeCheatKeys.includes(key.id) ? 'bg-purple-500 border-purple-400 text-white' : 'bg-gray-700/50 border-gray-600'}`}>{key.label}</button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
