import React, { useState } from 'react';
import { Key } from 'lucide-react';

interface ApiKeyModalProps {
  onKeySelected: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onKeySelected }) => {
  const [apiKey, setApiKey] = useState('');

  const handleSelectKey = async () => {
    if (apiKey.trim()) {
      // If user manually entered something, prioritize it
      localStorage.setItem('gemini_api_key', apiKey.trim());
      onKeySelected();
      return;
    }

    if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
      try {
        await window.aistudio.openSelectKey();
        onKeySelected();
      } catch (error) {
        console.error("Error opening API key selection:", error);
        alert("API 키 선택 중 오류가 발생했습니다. / An error occurred while selecting the API key.");
      }
    } else {
      alert("API 키를 입력해주세요. / Please enter an API key.");
    }
  };

  const isAiStudio = !!(window.aistudio && typeof window.aistudio.openSelectKey === 'function');

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-lg flex items-center justify-center z-50">
      <div className="bg-gray-900/80 border border-purple-500/50 rounded-2xl p-8 max-w-lg w-full mx-4 text-center shadow-2xl shadow-purple-500/20">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-purple-500/20 rounded-full border border-purple-500/30">
            <Key className="text-purple-400 w-8 h-8" />
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-4 text-purple-300 font-sci-fi">Sci-Fi Studio</h1>
        <p className="text-gray-300 mb-6 text-sm">
          이 애플리케이션의 텍스트, 이미지, 비디오 생성 기능은 Google Gemini 및 Veo 모델을 사용합니다. 계속하려면 API 키를 입력해야 합니다.
          <br />
          <span className="text-xs text-gray-500 mt-2 block">The generation features of this application use Google models. You must provide an API key to continue.</span>
        </p>

        <div className="mb-6 relative">
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter your Gemini API Key..."
            className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all font-mono text-sm"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSelectKey();
              }
            }}
          />
        </div>

        <button
          onClick={handleSelectKey}
          className="w-full bg-gradient-to-r from-purple-600/80 to-cyan-600/80 hover:from-purple-500 hover:to-cyan-500 border border-white/20 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-400/50"
        >
          {isAiStudio ? "API 키 선택 / Select API Key" : "저장하고 시작하기 / Save & Start"}
        </button>

        <p className="mt-6 text-xs text-gray-400 font-light">
          API 키 사용은 비용이 발생할 수 있습니다. 자세한 내용은{' '}
          <a
            href="https://ai.google.dev/gemini-api/docs/billing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 hover:underline transition-colors"
          >
            결제 문서
          </a>
          를 참고하세요.
        </p>
      </div>
    </div>
  );
};

export default ApiKeyModal;