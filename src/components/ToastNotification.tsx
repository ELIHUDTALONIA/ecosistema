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
  let icon = <Sparkles className="w-5 h-5 text-[var(--color-gold-text)]" />;
  let borderStyle = 'border-[var(--color-soft-borders)]/50 bg-[var(--color-card-bg)]';
  let badgeText = '';
  let badgeColor = '';

  switch (toast.type) {
    case 'coins':
      icon = <Coins className="w-5 h-5 text-[var(--color-gold-text)] animate-bounce" />;
      borderStyle = 'border-[var(--color-soft-borders)]/50 bg-[rgba(109,60,82,0.16)] shadow-[0_0_15px_rgba(75,33,56,0.12)]';
      badgeText = '+MargenCoins';
      badgeColor = 'bg-[rgba(109,60,82,0.16)] text-[var(--color-gold-text)] border border-[var(--color-soft-borders)]/50';
      break;
    case 'layout':
      icon = <Layers className="w-5 h-5 text-[var(--color-gold-text)]" />;
      borderStyle = 'border-[var(--color-soft-borders)]/50 bg-[var(--color-card-bg)] shadow-[0_0_15px_rgba(75,33,56,0.08)]';
      badgeText = 'Maquetación';
      badgeColor = 'bg-[rgba(109,60,82,0.14)] text-[var(--color-gold-text)] border border-[var(--color-soft-borders)]/40';
      break;
    case 'download':
      icon = <Download className="w-5 h-5 text-[var(--color-gold-text)] animate-pulse" />;
      borderStyle = 'border-[var(--color-soft-borders)]/50 bg-[var(--color-card-bg)] shadow-[0_0_15px_rgba(75,33,56,0.08)]';
      badgeText = 'Biblioteca';
      badgeColor = 'bg-[rgba(109,60,82,0.14)] text-[var(--color-gold-text)] border border-[var(--color-soft-borders)]/40';
      break;
    case 'success':
      icon = <CheckSquare className="w-5 h-5 text-[var(--color-gold-text)]" />;
      borderStyle = 'border-[var(--color-soft-borders)]/50 bg-[var(--color-card-bg)]';
      badgeText = 'Éxito';
      badgeColor = 'bg-[rgba(109,60,82,0.14)] text-[var(--color-gold-text)] border border-[var(--color-soft-borders)]/40';
      break;
    default:
      icon = <Sparkles className="w-5 h-5 text-[var(--color-secondary-text)]" />;
      borderStyle = 'border-[var(--color-soft-borders)]/50 bg-[var(--color-card-bg)]';
      badgeText = 'Notificación';
      badgeColor = 'bg-[rgba(109,60,82,0.1)] text-[var(--color-secondary-text)] border border-[var(--color-soft-borders)]/40';
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.93 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`pointer-events-auto flex items-start gap-3.5 p-4 rounded-xl border ${borderStyle} text-[var(--color-main-text)] shadow-xl overflow-hidden relative group`}
      id={`toast-${toast.id}`}
    >
      {/* Visual Accent glow line */}
      <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-[var(--color-primary-btn)] via-[var(--color-primary-btn-hover)] to-transparent" />

      {/* Left Icon Panel */}
      <div className="flex-shrink-0 p-1.5 rounded-lg bg-[rgba(27,12,26,0.14)] border border-[var(--color-soft-borders)]/50 self-start mt-0.5">
        {icon}
      </div>

      {/* Content panel */}
      <div className="flex-1 space-y-1 pr-4">
        <div className="flex items-center gap-2">
          <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${badgeColor}`}>
            {badgeText}
          </span>
          <h4 className="font-serif font-bold text-sm text-[var(--color-main-text)] leading-tight">
            {toast.title}
          </h4>
        </div>
        <p className="text-xs text-[var(--color-secondary-text)] leading-relaxed font-sans mt-1">
          {toast.message}
        </p>
      </div>

      {/* Dismiss Button */}
      <button
        onClick={() => onDismiss(toast.id)}
        className="flex-shrink-0 text-[var(--color-secondary-text)] hover:text-[var(--color-main-text)] p-1 rounded-md hover:bg-[rgba(109,60,82,0.12)] transition-colors"
        aria-label="Cerrar notificación"
        id={`toast-close-${toast.id}`}
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
