import React from 'react';
import { StoreItem, Transaction } from '../types';
import { Award, ShoppingBag, Coins, RefreshCw, Check, ArrowDownLeft, ArrowUpRight, Sparkles } from 'lucide-react';

interface StoreWalletProps {
  walletBalance: number;
  transactions: Transaction[];
  storeItems: StoreItem[];
  unlockedItemIds: string[];
  onBuyItem: (itemId: string, price: number) => void;
  onGrantCoins: (amount: number, reason: string) => void;
}

export default function StoreWallet({
  walletBalance,
  transactions,
  storeItems,
  unlockedItemIds,
  onBuyItem,
  onGrantCoins
}: StoreWalletProps) {

  const handleBuy = (item: StoreItem) => {
    if (unlockedItemIds.includes(item.id)) return;
    onBuyItem(item.id, item.price);
  };

  const handleTopUpSimulado = () => {
    onGrantCoins(100, 'Recarga simulada de cortesía en Sandbox de Notas al Margen 🪙');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Wallet overview card and quick claim */}
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Balance Card stats */}
        <div className="bg-[linear-gradient(135deg,rgba(109,60,82,0.22),var(--color-card-bg),rgba(75,33,56,0.16))] border-2 border-[var(--color-soft-borders)]/40 rounded-2xl p-6 flex flex-col justify-between shadow-[0_14px_36px_rgba(27,12,26,0.1)] relative overflow-hidden md:col-span-1">
          {/* Decorative coin graphic background */}
          <div className="absolute top-2 right-2 opacity-5 pointer-events-none">
            <Coins className="w-32 h-32 text-amber-500" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] text-[var(--color-gold-text)] font-mono tracking-widest uppercase font-bold block">
              Tu Saldo Disponible
            </span>
            <div className="flex items-baseline gap-2 pt-1 font-mono">
              <strong className="text-4xl font-bold text-[var(--color-gold-text)]">{walletBalance}</strong>
              <span className="text-lg text-[var(--color-secondary-text)]">🪙 MargenCoins</span>
            </div>
            <p className="text-[11px] text-[var(--color-secondary-text)] leading-relaxed font-sans pt-1">
              Esta es la moneda oficial de Notas al Margen. Úsala para comprar cubiertas refinadas, activar herramientas narrativas o sellar certificados intelectuales.
            </p>
          </div>

          <button
            onClick={handleTopUpSimulado}
            className="w-full mt-6 bg-[linear-gradient(135deg,var(--color-primary-btn),var(--color-primary-btn-hover))] text-[var(--color-main-bg)] font-sans font-bold text-xs py-2.5 px-4 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
            <span>Recargar +100 🪙 Gratis</span>
          </button>
        </div>

        {/* Ledger Transaction History (Spans 2) */}
        <div className="bg-[var(--color-card-bg)] border border-[var(--color-soft-borders)]/60 rounded-xl p-5 md:p-6 md:col-span-2 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-[var(--color-main-text)] flex items-center gap-1.5 border-b border-[var(--color-soft-borders)]/60 pb-2">
              <Coins className="w-5 h-5 text-amber-550" />
              <span>Historial Contable de la Cartera</span>
            </h4>

            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
              {transactions.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between text-xs p-2.5 rounded bg-[var(--color-main-bg)] border border-[var(--color-soft-borders)]/50"
                >
                  <div className="flex gap-2 items-center">
                    {t.type === 'ingreso' ? (
                      <span className="p-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-990/40">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span className="p-1 rounded bg-rose-955 text-rose-455 border border-rose-900/40">
                        <ArrowDownLeft className="w-3.5 h-3.5" />
                      </span>
                    )}

                    <div className="space-y-0.5">
                      <p className="text-[var(--color-main-text)] font-sans font-medium line-clamp-1">{t.description}</p>
                      <span className="text-[9px] text-[var(--color-secondary-text)] font-mono">{t.date}</span>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-xs font-bold ${
                      t.type === 'ingreso' ? 'text-[var(--color-gold-text)]' : 'text-[var(--color-primary-btn-hover)]'
                    }`}
                  >
                    {t.type === 'ingreso' ? '+' : '-'}{t.amount} 🪙
                  </span>
                </div>
              ))}

              {transactions.length === 0 && (
                <p className="text-xs text-[var(--color-secondary-text)] italic text-center py-8 font-sans">No se han registrado transacciones todavía.</p>
              )}
            </div>
          </div>

          <div className="text-[10px] text-stone-550 leading-relaxed font-sans pt-2 border-t border-stone-800/60">
            💡 <strong>¿Cómo ganar MargenCoins?</strong> Consigue monedas escribiendo nuevas notas en la Red social (+5 🪙), subiendo recursos editables a la biblioteca comunitaria (+40 🪙), o superando el cuestionario de personalidad del Museo (+30 🪙).
          </div>
        </div>
      </div>

      {/* Catalog items shop */}
      <div className="space-y-4">
        <h4 className="font-serif text-lg text-stone-100 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-amber-550" />
          <span>Tienda para Escritores y Lectores</span>
        </h4>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {storeItems.map((item) => {
            const isUnlocked = unlockedItemIds.includes(item.id);
            const cannotAfford = walletBalance < item.price;

            return (
              <div
                key={item.id}
                className={`bg-stone-900 border rounded-xl overflow-hidden p-5 flex flex-col justify-between space-y-4 shadow-sm transition-all ${
                  isUnlocked ? 'border-emerald-600/30 bg-stone-900/50' : 'border-stone-850'
                }`}
              >
                <div className="space-y-3">
                  {/* Photo mockup */}
                  <div className="relative h-28 w-full bg-stone-950 border border-stone-850 rounded-lg overflow-hidden flex items-center justify-center">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-35"
                    />
                    <div className="absolute inset-0 flex items-center justify-center p-3 text-center">
                      <span className="font-serif text-xs font-bold text-amber-400 line-clamp-2 uppercase tracking-wide">
                        {item.name.replace('Skins de Portada: ', '')}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono tracking-widest uppercase bg-stone-950 text-stone-500 border border-stone-850 px-2 py-0.5 rounded">
                        {item.category === 'Skins' ? 'Cubiertas / Skin' : item.category}
                      </span>
                      {!isUnlocked && (
                        <span className="font-mono text-xs font-bold text-amber-400 flex items-center gap-1">
                          {item.price} 🪙
                        </span>
                      )}
                    </div>
                    
                    <h5 className="font-serif font-bold text-sm text-stone-200">
                      {item.name}
                    </h5>
                    <p className="text-xs text-stone-400 leading-relaxed font-sans line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-stone-800/40">
                  {isUnlocked ? (
                    <div className="w-full bg-emerald-950/40 border border-emerald-990/45 text-emerald-400 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1">
                      <Check className="w-4 h-4 text-emerald-450 font-bold" />
                      <span>Adquirido y Desbloqueado</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleBuy(item)}
                      disabled={cannotAfford}
                      className={`w-full py-2.5 rounded-lg text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow ${
                        cannotAfford
                          ? 'bg-stone-950 border border-stone-850 text-stone-605 disabled:opacity-75 cursor-not-allowed'
                          : 'bg-amber-600 hover:bg-amber-500 text-stone-950'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {cannotAfford ? 'Insuficientes MargenCoins' : `Comprar por ${item.price} 🪙`}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
