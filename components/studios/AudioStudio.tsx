
import React, { useState, useEffect, useRef } from 'react';
import { AudioHistoryItem } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { generateSmartAudio } from '../../services/geminiService';
import { pcmToWavBlob } from '../../services/audioUtils';
import { getBlob, setBlob, deleteBlob } from '../../services/dbService';
import { Play, Loader2, Download, Trash2, Mic2, Sparkles, User } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const youngBoyPrompt = `A very young boy's voice approximately 5 years old, characterized by a high pitch and a bright, clear, and slightly enthusiastic (eager) timbre. The voice should sound American English, with a very quick, energetic speaking pace and a pronounced upward inflection at the end of sentences (curious and questioning tone). The delivery must be full of childlike wonder and confidence, sounding like a brave, excited protagonist.

"Oh, hey...? ling, you're awake?"

"That's great! Look over there, this is my newest friend!"

"Wow, is that true?",


"Oh really~? Ha Ha Ha, My naming sense is amazing after all!"

"Oh, right... Where were you heading anyway?"`;

const youngGirlPrompt = `Overall Voice Profile: A very young female voice, sounding like a mischievous, energetic toddler (Aged 3-4). The pitch is extremely high, thin, and very light (airy), like a delicate, rapidly vibrating string. The quality is bright and playful, like tiny, rapidly fluttering bells or the quick, sharp pop of magical bubbles.
The voice should sound guileless, bouncy, and highly energetic. A constant, subtle magical sparkle (like fast, high-frequency reverb) gives it an ethereal, yet slightly chaotic, otherworldly feel.
The delivery is fast and light, filled with a pure, innocent naughtiness and an eager curiosity, perfectly capturing a playful, restless sprite.
"Hi there! I'm Darling."
"Isn't my name so pretty~?"`;

const AudioStudio: React.FC = () => {
    const [script, setScript] = useState('');
    const [audioHistory, setAudioHistory] = useLocalStorage<AudioHistoryItem[]>('audioHistory', []);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [currentAudio, setCurrentAudio] = useState<{ id: string; url: string } | null>(null);
    const [historyAudioUrls, setHistoryAudioUrls] = useState<Record<string, string>>({});
    const [playbackRate, setPlaybackRate] = useState(1.0);

    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        const urls: Record<string, string> = {};
        const loadAudios = async () => {
            if (!Array.isArray(audioHistory)) return;
            for (const item of audioHistory) {
                if (item.audioId) {
                    try {
                        const blob = await getBlob(item.audioId);
                        if (blob) {
                            urls[item.id] = URL.createObjectURL(blob);
                        }
                    } catch (e) {
                        console.error(`Failed to load audio ${item.audioId}`, e);
                    }
                }
            }
            setHistoryAudioUrls(urls);
        };
        loadAudios();
        return () => {
            Object.values(urls).forEach(URL.revokeObjectURL);
        };
    }, [audioHistory]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.playbackRate = playbackRate;
        }
    }, [playbackRate]);

    const handleGenerateAudio = async () => {
        if (!script.trim()) {
            setError("대사를 입력해주세요. / Please enter text.");
            return;
        }
        setIsLoading(true);
        setError(null);

        try {
            // Use the simple regex-based audio generation
            const response = await generateSmartAudio(script);
            const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

            if (base64Audio) {
                const wavBlob = pcmToWavBlob(base64Audio);
                const audioId = uuidv4();
                await setBlob(audioId, wavBlob);

                const newHistoryItem: AudioHistoryItem = {
                    id: uuidv4(),
                    script: script,
                    audioId,
                };
                setAudioHistory(prev => [newHistoryItem, ...(Array.isArray(prev) ? prev : [])].slice(0, 25));

                const audioUrl = URL.createObjectURL(wavBlob);
                setCurrentAudio({ id: newHistoryItem.id, url: audioUrl });
            } else {
                throw new Error("API에서 오디오 데이터를 반환하지 않았습니다. / No audio data returned from API.");
            }
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다. / An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    };

    const playFromHistory = (item: AudioHistoryItem) => {
        const url = historyAudioUrls[item.id];
        if (url) {
            setCurrentAudio({ url, id: item.id });
            if (item.script) setScript(item.script);
        }
    };

    const deleteFromHistory = async (id: string) => {
        const itemToDelete = audioHistory.find(item => item.id === id);
        if (itemToDelete) {
            await deleteBlob(itemToDelete.audioId);
        }
        setAudioHistory(prev => (Array.isArray(prev) ? prev.filter(item => item.id !== id) : []));
        if (currentAudio?.id === id) {
            setCurrentAudio(null);
        }
    };

    return (
        <div className="flex h-full bg-transparent overflow-hidden gap-4">
            <div className="flex-1 flex flex-col">
                <div className="flex-1 overflow-y-auto pr-2 -mr-2 flex flex-col custom-scrollbar">
                    <div className="flex items-center p-5 mb-4 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md">
                        <Mic2 className="text-cyan-400 mr-3" />
                        <h1 className="text-xl font-bold text-cyan-300 font-sci-fi tracking-wider">오디오 스튜디오 / AUDIO STUDIO</h1>
                    </div>

                    <div className="bg-slate-900/40 p-5 rounded-xl border border-white/5 backdrop-blur-md flex-1 flex flex-col min-h-[300px]">
                        <div className="flex items-center justify-between mb-3">
                            <label className="text-sm font-bold text-gray-300">스크립트 입력 (Script)</label>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setScript(youngBoyPrompt)}
                                    className="px-3 py-1 bg-blue-900/40 hover:bg-blue-800/60 border border-blue-600/40 text-blue-200 text-xs rounded transition-all flex items-center"
                                >
                                    <User size={12} className="mr-1" /> 영보이 예시
                                </button>
                                <button
                                    onClick={() => setScript(youngGirlPrompt)}
                                    className="px-3 py-1 bg-pink-900/40 hover:bg-pink-800/60 border border-pink-600/40 text-pink-200 text-xs rounded transition-all flex items-center"
                                >
                                    <User size={12} className="mr-1" /> 영걸 예시
                                </button>
                            </div>
                        </div>
                        <div className="mb-3 flex justify-end">
                            <span className="text-xs text-cyan-400 bg-cyan-900/30 px-2 py-1 rounded border border-cyan-500/30 flex items-center gap-1"><Sparkles size={12} /> "따옴표 안의 대사만 읽습니다"</span>
                        </div>
                        <textarea
                            value={script}
                            onChange={e => setScript(e.target.value)}
                            placeholder={`상황 묘사는 무시하고 대사만 읽습니다.\n\n예시:\n거인이 소리쳤다. "거기 멈춰!"\n소년은 겁에 질려 말했다. "살려주세요..."`}
                            className="input-glass w-full flex-1 p-4 mb-2 text-lg leading-relaxed resize-none"
                        />
                    </div>

                    {error && <div className="mt-4 text-red-400 bg-red-900/50 p-3 rounded-md border border-red-700/50">{error}</div>}

                    {/* Player & Controls Section - Always Visible */}
                    <div className="mt-4 bg-slate-900/40 p-5 rounded-xl border border-white/5 backdrop-blur-md">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-slate-200 flex items-center uppercase tracking-wider">
                                <Play size={18} className="mr-2 text-cyan-400" />
                                {currentAudio ? "내용 재생 / Now Playing" : "재생기 / Player"}
                            </h3>
                            {currentAudio && (
                                <a href={currentAudio.url} download={`audio_${currentAudio.id}.wav`} className="flex items-center bg-cyan-600/20 hover:bg-cyan-600/40 border border-cyan-500/50 px-3 py-1.5 rounded-lg text-cyan-200 text-sm transition-all shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                                    <Download size={16} className="mr-2" /> 다운로드
                                </a>
                            )}
                        </div>

                        {currentAudio ? (
                            <audio
                                ref={audioRef}
                                controls
                                src={currentAudio.url}
                                className="w-full mb-4"
                                autoPlay
                                key={currentAudio.id}
                                onPlay={(e) => e.currentTarget.playbackRate = playbackRate}
                            />
                        ) : (
                            <div className="w-full h-12 bg-gray-900/50 rounded-full flex items-center justify-center text-gray-500 border border-gray-700 mb-4 italic">
                                대기 중... 오디오를 생성하면 여기서 재생됩니다.
                            </div>
                        )}

                        <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-bold text-purple-300">재생 속도 (Speed Control)</span>
                                <span className="text-sm font-mono text-gray-300 bg-gray-700 px-2 py-1 rounded">{playbackRate.toFixed(1)}x</span>
                            </div>
                            <input
                                type="range"
                                min="0.5"
                                max="2.0"
                                step="0.1"
                                value={playbackRate}
                                onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 transition-all"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>0.5x (Slow)</span>
                                <span>1.0x (Normal)</span>
                                <span>2.0x (Fast)</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Generate Button */}
                <div className="flex-none pt-4 mt-2">
                    <button
                        onClick={handleGenerateAudio}
                        disabled={isLoading}
                        className="w-full btn-glass py-4 px-6 flex items-center justify-center text-xl relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/0 via-cyan-400/20 to-cyan-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        {isLoading ? <><Loader2 className="animate-spin mr-3" /> 오디오 생성 중...</> : <><Sparkles className="mr-2 text-cyan-300 group-hover:animate-pulse" /> <span className="relative z-10 text-cyan-50 font-semibold tracking-wide">오디오 생성 (TTS)</span></>}
                    </button>
                </div>
            </div>

            {/* History Sidebar */}
            <div className="w-80 p-5 bg-slate-900/40 rounded-xl border border-white/5 backdrop-blur-md flex flex-col overflow-hidden">
                <h2 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider font-sci-fi flex items-center border-b border-white/5 pb-2">History</h2>
                <div className="flex-1 overflow-y-auto space-y-3 -mr-2 pr-2 custom-scrollbar">
                    {Array.isArray(audioHistory) && audioHistory.map(item => (
                        <div key={item.id} className={`p-3 rounded-lg bg-slate-800/40 border transition-all cursor-pointer hover:bg-slate-700/50 ${currentAudio?.id === item.id ? 'border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]' : 'border-white/5'}`} onClick={() => playFromHistory(item)}>
                            <p className="text-xs text-slate-300 line-clamp-3 italic mb-2">{item.script || "No script"}</p>
                            <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                <span className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">Click to Play</span>
                                <button onClick={(e) => { e.stopPropagation(); deleteFromHistory(item.id); }} className="text-slate-500 hover:text-red-400 p-1 rounded-full hover:bg-red-500/10 transition-colors"><Trash2 size={14} /></button>
                            </div>
                        </div>
                    ))}
                    {audioHistory.length === 0 && <p className="text-slate-500 text-sm text-center mt-4">생성된 오디오가 없습니다.</p>}
                </div>
            </div>
        </div>
    );
};

export default AudioStudio;