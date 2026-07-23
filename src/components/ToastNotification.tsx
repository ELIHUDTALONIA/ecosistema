import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Coins, Layers, Download, X, CheckSquare, Sparkles } from 'lucide-react';
import { Toast } from '../types';

interface ToastContainerProps {
  toasts: Toast[];
  onDismiss: (id: string) => void;
}

export default function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none px-4 md:px-0"
      id="toast-container"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ toast, onDismiss }: { key?: string; toast: Toast; onDismiss: (id: string) => void }) {
  // Auto dismiss after 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  // Styling and Icon based on type
  let icon = <Sparkles className="w-5 h-5 text-amber-400" />;
  let borderStyle = 'border-stone-800 bg-[#16161a]';
  let badgeText = '';
  let badgeColor = '';

  switch (toast.type) {
    case 'coins':
      icon = <Coins className="w-5 h-5 text-amber-400 animate-bounce" />;
      borderStyle = 'border-amber-500/40 bg-zinc-900/95 shadow-[0_0_15px_rgba(245,158,11,0.1)]';
      badgeText = '+MargenCoins';
      badgeColor = 'bg-amber-500/10 text-amber-400 border border-amber-500/30';
      break;
    case 'layout':
      icon = <Layers className="w-5 h-5 text-sky-400" />;
      borderStyle = 'border-sky-500/30 bg-stone-900/95 shadow-[0_0_15px_rgba(14,165,233,0.08)]';
      badgeText = 'Maquetación';
      badgeColor = 'bg-sky-500/10 text-sky-400 border border-sky-500/30';
      break;
    case 'download':
      icon = <Download className="w-5 h-5 text-emerald-400 animate-pulse" />;
      borderStyle = 'border-emerald-500/30 bg-stone-900/95 shadow-[0_0_15px_rgba(16,185,129,0.08)]';
      badgeText = 'Biblioteca';
      badgeColor = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30';
      break;
    case 'success':
      icon = <CheckSquare className="w-5 h-5 text-teal-400" />;
      borderStyle = 'border-teal-500/30 bg-stone-900/95';
      badgeText = 'Éxito';
      badgeColor = 'bg-teal-500/10 text-teal-400 border border-teal-500/20';
      break;
    default:
      icon = <Sparkles className="w-5 h-5 text-stone-400" />;
      borderStyle = 'border-stone-800 bg-stone-900/95';
      badgeText = 'Notificación';
      badgeColor = 'bg-stone-500/10 text-stone-300 border border-stone-800';
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.93 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`pointer-events-auto flex items-start gap-3.5 p-4 rounded-xl border ${borderStyle} text-slate-100 shadow-xl overflow-hidden relative group`}
      id={`toast-${toast.id}`}
    >
      {/* Visual Accent glow line */}
      <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-amber-500/80 via-amber-400/20 to-transparent" />

      {/* Left Icon Panel */}
      <div className="flex-shrink-0 p-1.5 rounded-lg bg-black/40 border border-stone-800 self-start mt-0.5">
        {icon}
      </div>

      {/* Content panel */}
      <div className="flex-1 space-y-1 pr-4">
        <div className="flex items-center gap-2">
          <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${badgeColor}`}>
            {badgeText}
          </span>
          <h4 className="font-serif font-bold text-sm text-stone-100 leading-tight">
            {toast.title}
          </h4>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed font-sans mt-1">
          {toast.message}
        </p>
      </div>

      {/* Dismiss Button */}
      <button
        onClick={() => onDismiss(toast.id)}
        className="flex-shrink-0 text-stone-500 hover:text-stone-300 p-1 rounded-md hover:bg-stone-800/50 transition-colors"
        aria-label="Cerrar notificación"
        id={`toast-close-${toast.id}`}
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
