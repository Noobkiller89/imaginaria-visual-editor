import React from 'react';
import { DownloadCloud, Trash2, FileImage, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../utils/cn';

interface ExportModalProps {
    showExport: boolean;
    setShowExport: (show: boolean) => void;
    exportFormat: string;
    setExportFormat: (fmt: string) => void;
    exportMultiplier: number;
    setExportMultiplier: (m: number) => void;
    exportQuality: number;
    setExportQuality: (q: number) => void;
    currentPreset: any;
    handleExport: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
    showExport,
    setShowExport,
    exportFormat,
    setExportFormat,
    exportMultiplier,
    setExportMultiplier,
    exportQuality,
    setExportQuality,
    currentPreset,
    handleExport
}) => {
    return (
        <AnimatePresence>
            {showExport && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6" onClick={() => setShowExport(false)}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="p-6 border-b border-white/5 flex items-center justify-between">
                            <h3 className="text-xl font-semibold flex items-center gap-2"><DownloadCloud size={20} className="text-indigo-500" /> Export Options</h3>
                            <button onClick={() => setShowExport(false)} className="p-2 hover:bg-white/5 rounded-full"><Trash2 size={20} className="rotate-45" /></button>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="space-y-3">
                                <label className="text-xs text-zinc-400 uppercase font-bold tracking-wider">Format</label>
                                <div className="grid grid-cols-4 gap-2">
                                    {['png', 'jpeg', 'webp', 'json'].map(fmt => (
                                        <button key={fmt} onClick={() => setExportFormat(fmt)} className={cn("py-3 rounded-xl border text-sm font-medium uppercase transition-all", exportFormat === fmt ? "bg-indigo-600/20 border-indigo-500 text-indigo-400" : "bg-zinc-800 border-white/5 text-zinc-400 hover:bg-zinc-700")}> {fmt} </button>
                                    ))}
                                </div>
                            </div>
                            {/* ... scale and quality ... */}
                            <button onClick={handleExport} className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"><Download size={18} /> Download File</button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
