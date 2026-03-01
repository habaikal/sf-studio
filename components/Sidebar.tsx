import React from 'react';
import { Studio } from '../types';
import { Image, Film, FlaskConical, Headphones, Mic, Sparkles } from 'lucide-react';

interface SidebarProps {
  activeStudio: Studio;
  setActiveStudio: (studio: Studio) => void;
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void }> = ({ icon, label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full px-4 py-3.5 my-2 rounded-xl transition-all duration-300 group relative overflow-hidden ${isActive
        ? 'bg-cyan-900/30 text-neon-cyan border border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
        }`}
    >
      {isActive && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-cyan shadow-[0_0_10px_#06b6d4]"></div>
      )}
      <div className={`mr-4 transition-transform duration-300 ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'group-hover:scale-110'}`}>
        {icon}
      </div>
      <span className="font-medium tracking-wide text-sm whitespace-nowrap">{label}</span>
    </button>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeStudio, setActiveStudio }) => {
  const navItems = [
    { id: Studio.Image, icon: <Image size={24} />, label: 'Image Studio' },
    { id: Studio.Video, icon: <Film size={24} />, label: 'Video Studio' },
    { id: Studio.PromptLab, icon: <FlaskConical size={24} />, label: 'Prompt Lab' },
    { id: Studio.Audio, icon: <Headphones size={24} />, label: 'Audio Studio' },
    { id: Studio.Recording, icon: <Mic size={24} />, label: 'Recording Studio' },
  ];

  return (
    <aside className="w-72 h-screen bg-slate-900/60 backdrop-blur-xl border-r border-white/10 flex flex-col shadow-[10px_0_30px_rgba(0,0,0,0.5)] z-20">
      <div
        onClick={() => setActiveStudio(Studio.Image)}
        className="p-6 flex flex-col items-center justify-center border-b border-white/5 relative overflow-hidden cursor-pointer group"
        title="Go to Main Studio"
      >
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl group-hover:bg-purple-500/30 transition-colors"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl group-hover:bg-cyan-500/30 transition-colors"></div>

        <Sparkles className="text-neon-cyan mb-2 w-10 h-10 animate-pulse drop-shadow-[0_0_15px_rgba(6,182,212,0.8)] group-hover:scale-110 transition-transform duration-300" />
        <h1 className="text-2xl font-black text-center leading-tight font-sci-fi group-hover:scale-105 transition-transform duration-300">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 neon-text-cyan flex flex-col pt-2">
            <span className="text-3xl tracking-widest uppercase">Sci-Fi Studio</span>
          </span>
        </h1>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6 custom-scrollbar">
        <div className="space-y-1">
          <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 font-sci-fi">Modules</p>
          {navItems.map(item => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={activeStudio === item.id}
              onClick={() => setActiveStudio(item.id)}
            />
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-white/5 flex items-center justify-center">
        <div className="glass-panel px-4 py-2 rounded-full w-full flex items-center justify-center gap-2 text-xs font-semibold text-slate-400 border-white/5">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#06b6d4]"></span>
          Powered by Gemini
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;