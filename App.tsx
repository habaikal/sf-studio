import React, { useState, useEffect } from 'react';
import { BookOpen, Key, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import UserManual from './components/UserManual';
import { ImageStudio } from './components/studios/ImageStudio'; // Changed to named import
import VideoStudio from './components/studios/VideoStudio';
import PromptLab from './components/studios/PromptLab';
import AudioStudio from './components/studios/AudioStudio';
import RecordingStudio from './components/studios/RecordingStudio';
import ApiKeyModal from './components/ApiKeyModal';
import GlassPanel from './components/ui/GlassPanel';
import { Studio } from './types';
import useLocalStorage from './hooks/useLocalStorage';

const App: React.FC = () => {
  const [activeStudioState, setActiveStudioState] = useLocalStorage<Studio>('activeStudio', Studio.Manual);
  const [previousStudio, setPreviousStudio] = useState<Studio>(Studio.Image);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [isKeyChecked, setIsKeyChecked] = useState(false);

  const activeStudio = activeStudioState;

  const setActiveStudio = (newStudio: Studio) => {
    if (newStudio === Studio.Manual && activeStudio !== Studio.Manual) {
      setPreviousStudio(activeStudio);
    }
    setActiveStudioState(newStudio);
  };

  useEffect(() => {
    const checkApiKey = async () => {
      if (activeStudio === Studio.Video && !isKeyChecked) {
        if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
          try {
            const hasKey = await window.aistudio.hasSelectedApiKey();
            if (!hasKey) {
              setIsKeyModalOpen(true);
            } else {
              setIsKeyChecked(true);
            }
          } catch (error) {
            console.error("Error checking for API key:", error);
            setIsKeyModalOpen(true); // Assume key is needed if check fails
          }
        } else {
          // Check local storage or environment variables
          const hasKey = localStorage.getItem('gemini_api_key') || process.env.API_KEY;
          if (!hasKey) {
            setIsKeyModalOpen(true);
          } else {
            setIsKeyChecked(true);
          }
        }
      }
    };
    checkApiKey();
  }, [activeStudio, isKeyChecked]);

  useEffect(() => {
    const hasSeenManual = localStorage.getItem('hasSeenManual_v2');
    if (!hasSeenManual) {
      setActiveStudio(Studio.Manual);
      localStorage.setItem('hasSeenManual_v2', 'true');
    }
  }, [setActiveStudio]);

  const handleKeySelected = () => {
    setIsKeyModalOpen(false);
    setIsKeyChecked(true);
  };

  const renderStudio = () => {
    // Only render video studio if key is checked or modal is not required.
    if (activeStudio === Studio.Video && !isKeyChecked && !isKeyModalOpen) {
      return null; // Or a loading indicator
    }

    switch (activeStudio) {
      case Studio.Manual:
        return <UserManual setActiveStudio={setActiveStudio} />;
      case Studio.Image:
        return <ImageStudio setApiKeyModalOpen={setIsKeyModalOpen} />;
      case Studio.Video:
        return <VideoStudio setApiKeyModalOpen={setIsKeyModalOpen} />;
      case Studio.PromptLab:
        return <PromptLab />;
      case Studio.Audio:
        return <AudioStudio />;
      case Studio.Recording:
        return <RecordingStudio />;
      default:
        return <ImageStudio setApiKeyModalOpen={setIsKeyModalOpen} />;
    }
  };

  return (
    <div className="flex h-screen bg-transparent text-slate-200 font-sans overflow-hidden">
      {/* Background elements are handled in index.html and index.css */}
      {isKeyModalOpen && <ApiKeyModal onKeySelected={handleKeySelected} />}

      <Sidebar activeStudio={activeStudio} setActiveStudio={setActiveStudio} />

      <main className="flex-1 overflow-hidden p-4 relative z-10 flex flex-col">
        <div className="absolute top-6 right-8 z-50 flex gap-4">
          <button
            onClick={() => setIsKeyModalOpen(true)}
            className="flex items-center justify-center py-2 px-4 rounded-xl transition-all duration-300 bg-slate-900/60 text-slate-400 border border-white/10 hover:bg-slate-800 hover:text-purple-300 hover:border-purple-500/30 shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
            title="API Key Settings"
          >
            <Key size={18} />
            <span className="ml-2 font-medium text-sm font-sci-fi tracking-wider hidden sm:inline-block">API KEY</span>
          </button>

          <button
            onClick={() => {
              if (activeStudio === Studio.Manual) {
                setActiveStudio(previousStudio); // Go back to the previous screen
              } else {
                setActiveStudio(Studio.Manual); // Open manual
              }
            }}
            className={`flex items-center justify-center py-2 px-4 rounded-xl transition-all duration-300 shadow-[0_4px_10px_rgba(0,0,0,0.3)] ${activeStudio === Studio.Manual
              ? 'bg-red-900/40 text-red-300 border border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:bg-red-800/60'
              : 'bg-cyan-900/40 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-800/60 hover:text-cyan-200 hover:border-cyan-500/60'
              }`}
            title={activeStudio === Studio.Manual ? "Close Manual" : "User Manual"}
          >
            {activeStudio === Studio.Manual ? <X size={20} /> : <BookOpen size={20} />}
            <span className="ml-2 font-medium text-sm font-sci-fi tracking-wider hidden sm:inline-block">
              {activeStudio === Studio.Manual ? 'CLOSE MANUAL' : 'USER MANUAL'}
            </span>
          </button>
        </div>

        <GlassPanel className="flex-1 flex flex-col w-full h-full overflow-hidden border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.1)]">
          {renderStudio()}
        </GlassPanel>
      </main>
    </div>
  );
};

export default App;