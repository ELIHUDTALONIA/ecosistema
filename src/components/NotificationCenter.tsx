import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, BellRing, MessageSquare, Library, Coins, Sparkles, Check, Trash2, Zap, X, Clock } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationCenterProps {
  notifications: AppNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onClearAll: () => void;
  onNotificationClick: (tab: any) => void;
  onSimulateEvent: () => void;
}

export default function NotificationCenter({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onClearAll,
  onNotificationClick,
  onSimulateEvent
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleItemClick = (notif: AppNotification) => {
    onMarkRead(notif.id);
    if (notif.linkTab) {
      onNotificationClick(notif.linkTab);
    }
    setIsOpen(false);
  };

  // Get responsive icon and accent color based on notification type
  const getStyleForType = (type: AppNotification['type']) => {
    switch (type) {
      case 'blog_comment':
        return {
          icon: <MessageSquare className="w-4 h-4 text-orange-400" />,
          borderColor: 'border-orange-500/20 bg-orange-950/20',
          badgeText: 'Comentario',
          badgeClass: 'bg-orange-500/10 text-orange-400 border-orange-500/20'
        };
      case 'club_activity':
        return {
          icon: <Library className="w-4 h-4 text-teal-400" />,
          borderColor: 'border-teal-500/20 bg-teal-950/20',
          badgeText: 'Ecos de Papel',
          badgeClass: 'bg-teal-500/10 text-teal-400 border-teal-500/20'
        };
      case 'coins':
        return {
          icon: <Coins className="w-4 h-4 text-amber-400" />,
          borderColor: 'border-amber-500/20 bg-amber-950/20',
          badgeText: 'MargenCoins',
          badgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
        };
      case 'general':
      default:
        return {
          icon: <Sparkles className="w-4 h-4 text-sky-400" />,
          borderColor: 'border-sky-500/20 bg-sky-950/10',
          badgeText: 'Berna / KDP',
          badgeClass: 'bg-sky-500/10 text-sky-400 border-sky-500/20'
        };
    }
  };

  return (
    <div className="relative font-sans text-xs" ref={dropdownRef} id="notification-center">
      {/* Bell toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex items-center justify-center p-2 rounded-full border border-[var(--color-soft-borders)]/50 bg-[rgba(109,60,82,0.12)] hover:bg-[rgba(109,60,82,0.2)] text-[var(--color-main-text)] hover:text-[var(--color-main-text)] transition-all cursor-pointer shadow-sm group active:scale-95"
        title="Ver bandeja de notificaciones en tiempo real"
      >
        {unreadCount > 0 ? (
          <BellRing className="w-4.5 h-4.5 text-amber-500 animate-wiggle" />
        ) : (
          <Bell className="w-4.5 h-4.5 group-hover:scale-105 transition-transform text-slate-400" />
        )}

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-primary-btn)] text-[8.5px] font-bold text-[var(--color-main-bg)] shadow-md ring-2 ring-[var(--color-main-bg)] animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notifications Dropdown Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97, transition: { duration: 0.15 } }}
            className="absolute right-0 mt-3.5 w-80 md:w-96 bg-[var(--color-card-bg)] border border-[var(--color-soft-borders)]/60 rounded-xl shadow-2xl z-[999] overflow-hidden"
            id="notification-dropdown"
          >
            {/* Header part */}
            <div className="p-4 bg-[rgba(109,60,82,0.12)] border-b border-[var(--color-soft-borders)]/50 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-sm font-bold text-slate-200 flex items-center gap-2">
                  <span>Campana al Margen</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Sincronizada
                  </span>
                </h3>
                <p className="text-[10.5px] text-slate-500 mt-0.5">
                  Notificaciones e interacción en tiempo real
                </p>
              </div>

              <div className="flex gap-1.5">
                {/* Instant Simulator trigger */}
                <button
                  onClick={() => {
                    onSimulateEvent();
                    // Subtle visual cue
                  }}
                  className="p-1 px-2.5 rounded bg-amber-600/10 hover:bg-amber-600/25 border border-amber-600/30 text-amber-400 hover:text-amber-300 font-bold text-[9px] font-mono flex items-center gap-1 transition-colors cursor-pointer"
                  title="Simular nueva actividad o análisis instantáneamente"
                >
                  <Zap className="w-3 h-3 text-amber-400 animate-pulse" />
                  <span>Simular Evento</span>
                </button>
              </div>
            </div>

            {/* Notifications feed list */}
            <div className="max-h-[360px] overflow-y-auto divide-y divide-stone-900">
              {notifications.length > 0 ? (
                notifications.map((notif) => {
                  const style = getStyleForType(notif.type);
                  return (
                    <div
                      key={notif.id}
                      onClick={() => handleItemClick(notif)}
                      className={`p-4 transition-colors text-left flex gap-3 relative cursor-pointer ${
                        notif.read ? 'bg-stone-950/30 hover:bg-stone-900/30' : 'bg-[#181512] hover:bg-[#201a14] border-l-2 border-amber-500/80 shadow-inner'
                      }`}
                      id={`notification-item-${notif.id}`}
                    >
                      {/* Left Badge Icon */}
                      <div className={`flex-shrink-0 p-1.5 rounded-lg border h-7 w-7 flex items-center justify-center ${style.borderColor}`}>
                        {style.icon}
                      </div>

                      {/* Info Panel */}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-1.5 flex-wrap-wrap">
                          <span className={`text-[8.5px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.2 rounded border ${style.badgeClass}`}>
                            {style.badgeText}
                          </span>
                          <span className="text-[9px] text-stone-500 flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5 text-stone-500" />
                            {notif.timestamp}
                          </span>
                        </div>

                        <h4 className={`text-stone-200 text-xs font-semibold font-sans leading-tight mt-1 ${notif.read ? 'text-slate-350' : 'text-slate-100 font-bold'}`}>
                          {notif.title}
                        </h4>
                        
                        <p className="text-[11px] text-slate-400 leading-normal font-sans pt-0.5">
                          {notif.message}
                        </p>

                        {!notif.read && (
                          <div className="pt-1.5 flex gap-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onMarkRead(notif.id);
                              }}
                              className="text-[9.5px] text-amber-500 hover:text-amber-400 font-medium flex items-center gap-1 bg-amber-500/5 hover:bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/10 transition-all"
                            >
                              <Check className="w-3 h-3 text-amber-500" />
                              <span>Marcar leído</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {!notif.read && (
                        <div className="absolute top-4 right-4 h-1.5 w-1.5 rounded-full bg-amber-500 shadow-sm shadow-amber-500" />
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="p-10 text-center space-y-3">
                  <div className="mx-auto w-10 h-10 bg-stone-900/50 rounded-full flex items-center justify-center border border-stone-800">
                    <Bell className="w-5 h-5 text-stone-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-stone-400 font-semibold">Bandeja Vacía</p>
                    <p className="text-[10px] text-stone-600 max-w-xs mx-auto">
                      No has recibido nuevas alertas. Los comentarios en tus publicaciones o tertulias aparecerán aquí en tiempo real.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer controls panel */}
            <div className="p-3 bg-stone-900 border-t border-stone-850 flex items-center justify-between text-[10px]">
              <button
                disabled={notifications.length === 0}
                onClick={onClearAll}
                className="text-stone-500 hover:text-rose-450 flex items-center gap-1 disabled:opacity-40 select-none cursor-pointer p-1 rounded hover:bg-stone-950/20"
                title="Eliminar historial completo"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Vaciar bandeja</span>
              </button>

              <button
                disabled={unreadCount === 0}
                onClick={onMarkAllRead}
                className="text-amber-600 hover:text-amber-500 font-bold flex items-center gap-1 disabled:opacity-40 select-none cursor-pointer p-1 rounded hover:bg-stone-950/20"
                title="Marcar todas como leídas"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Marcar todas</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
