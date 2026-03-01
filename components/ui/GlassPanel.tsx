import React, { ReactNode } from 'react';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

const GlassPanel: React.FC<GlassPanelProps> = ({ children, className = '', hoverEffect = false }) => {
  return (
    <div className={`glass-panel rounded-2xl p-6 ${hoverEffect ? 'glass-panel-hover' : ''} ${className}`}>
      {children}
    </div>
  );
};

export default GlassPanel;
