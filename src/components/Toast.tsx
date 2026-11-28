import React, { useEffect } from 'react';
import { CheckIcon } from './Icons';

interface ToastProps {
  message: string;
  subMessage?: string;
  isVisible: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, subMessage, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 2400);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none animate-in fade-in slide-in-from-bottom-3 duration-200">
      <div className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl bg-yartz-main-30-1 text-white shadow-sheet-dark border border-white/10 backdrop-blur-md">
        <div className="w-6 h-6 rounded-full bg-yartz-accent-1 flex items-center justify-center text-white shrink-0">
          <CheckIcon size={14} />
        </div>
        <div>
          <div className="text-sm font-semibold tracking-tight">{message}</div>
          {subMessage && <div className="text-xs text-yartz-neutral-80">{subMessage}</div>}
        </div>
      </div>
    </div>
  );
};
