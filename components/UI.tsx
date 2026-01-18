import React, { useEffect, useMemo, useState } from 'react';
import { IconCheck, IconMaximize, IconMinimize, IconX } from '../icons';
import { BinderMap, BinderEntry } from '../types';

interface ToastProps {
    msg: string | null;
    onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ msg, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [msg]);
    if (!msg) return null;
    return (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-800 border border-indigo-500 text-white px-6 py-3 rounded-xl shadow-2xl z-[100] animate-bounce flex items-center gap-2">
            <IconCheck />
            <span className="font-semibold">{msg}</span>
        </div>
    );
};

interface ConfirmDialogProps {
    config: { msg: string; action: () => void } | null;
    onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ config, onCancel }) => {
    if (!config) return null;
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <div className="bg-slate-800 rounded-xl p-6 w-full max-w-sm border border-slate-700 shadow-2xl transform transition-all scale-100">
                <h3 className="text-xl font-bold mb-3 text-white">Confirm Action</h3>
                <p className="text-slate-300 mb-6">{config.msg}</p>
                <div className="flex justify-end gap-3">
                    <button onClick={onCancel} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">Cancel</button>
                    <button onClick={() => { config.action(); onCancel(); }} className="px-5 py-2 bg-red-600 hover:bg-red-500 rounded-lg text-sm font-bold text-white shadow-lg transition-transform active:scale-95">Confirm</button>
                </div>
            </div>
        </div>
    );
};

interface ImagePreviewProps {
    src: string;
    onClose: () => void;
}

export const ImagePreviewModal: React.FC<ImagePreviewProps> = ({ src, onClose }) => {
    const [fillMode, setFillMode] = useState(false);
    useEffect(() => {
        const viewport = document.querySelector('meta[name="viewport"]');
        if (viewport) viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes');
        return () => { if (viewport) viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'); };
    }, []);
    if (!src) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black" onClick={onClose}>
            <div className="absolute top-4 right-4 flex gap-4 z-50">
                <button onClick={(e) => { e.stopPropagation(); setFillMode(!fillMode); }} className="text-white hover:text-indigo-400 bg-slate-800/80 p-3 rounded-full backdrop-blur transition-colors">
                    {fillMode ? <IconMinimize /> : <IconMaximize />}
                </button>
                <button onClick={onClose} className="text-white hover:text-red-400 bg-slate-800/80 p-3 rounded-full backdrop-blur transition-colors">
                    <IconX />
                </button>
            </div>
            <img src={src} className={`transition-all duration-300 animate-zoom ${fillMode ? "w-full h-full object-cover" : "max-w-full max-h-full object-contain p-1"}`} onClick={(e) => e.stopPropagation()} alt="Preview" />
        </div>
    );
};

interface StatsBarProps {
    binder: BinderMap;
    totalCards: number;
    ownedCards: number;
}

export const StatsBar: React.FC<StatsBarProps> = ({ binder, totalCards, ownedCards }) => {
    const totalValue = useMemo(() => {
        return Object.values(binder).reduce((acc: number, curr: BinderEntry) => {
            if (!curr.value) return acc;
            const val = parseFloat(curr.value.replace(/[^0-9.]/g, ''));
            return acc + (isNaN(val) ? 0 : val);
        }, 0);
    }, [binder]);

    const percentage = totalCards > 0 ? Math.round((ownedCards / totalCards) * 100) : 0;

    return (
        <div className="bg-slate-800 border-b border-slate-700 p-2 md:p-3 stats-gradient">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm">
                <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                        <span className="text-slate-400 text-xs uppercase font-bold">Progress</span>
                        <span className="text-white font-bold">{ownedCards} <span className="text-slate-500">/</span> {totalCards} <span className="text-indigo-400 text-xs">({percentage}%)</span></span>
                    </div>
                    <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden mt-1">
                        <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${percentage}%` }}></div>
                    </div>
                </div>
                
                <div className="flex flex-col text-right">
                    <span className="text-slate-400 text-xs uppercase font-bold">Total Value</span>
                    <span className="text-green-400 font-bold font-mono text-lg">£{totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
            </div>
        </div>
    );
};

export const DexJumpSidebar: React.FC<{ entries: any[] }> = ({ entries }) => {
    const scrollToDex = (dexNum: number) => {
        const targetEntry = entries.find(e => e.apiId >= dexNum);
        if (targetEntry) {
            const el = document.getElementById(`poke-card-${targetEntry.key}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };
    const handleTouchMove = (e: React.TouchEvent) => {
        const touch = e.touches[0];
        const el = document.elementFromPoint(touch.clientX, touch.clientY) as HTMLElement;
        if (el && el.dataset.jump) scrollToDex(parseInt(el.dataset.jump));
    };
    const maxId = entries.length > 0 ? entries[entries.length - 1].apiId : 151;
    const ticks = [1];
    const step = maxId > 251 ? 50 : 30;
    for (let i = step; i < maxId; i += step) ticks.push(i);
    if (maxId > 1) ticks.push(maxId);

    return (
        <div className="fixed right-1 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-1 items-center bg-black/20 backdrop-blur-sm p-1 rounded-full py-2 dex-scrubber opacity-40 hover:opacity-100 transition-opacity duration-300" onTouchMove={handleTouchMove}>
            {ticks.map(t => (
                <div key={t} onClick={() => scrollToDex(t)} data-jump={t} className="text-[9px] font-bold text-slate-300 hover:text-white cursor-pointer w-6 h-4 flex items-center justify-center select-none">{t}</div>
            ))}
        </div>
    );
};