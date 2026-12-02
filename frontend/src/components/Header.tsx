import React from 'react';
import {
    Undo2,
    Redo2,
    Grid3x3,
    Loader2,
    Save,
    UserCircle,
    Layout,
    Wand2,
    UploadCloud,
    DownloadCloud
} from 'lucide-react';
import { cn } from '../utils/cn';
import { PRESETS, PROFILES } from '../utils/constants';
import { Preset, Profile } from '../types';

interface HeaderProps {
    undo: () => void;
    redo: () => void;
    historyIndex: number;
    historyLength: number;
    showGrid: boolean;
    setShowGrid: (show: boolean) => void;
    isSaving: boolean;
    activeProfile: Profile;
    setActiveProfile: (profile: Profile) => void;
    currentPreset: Preset;
    setCurrentPreset: (preset: Preset) => void;
    setShowVariantsModal: (show: boolean) => void;
    jsonInputRef: React.RefObject<HTMLInputElement>;
    setShowExport: (show: boolean) => void;
    canvas: any;
}

export const Header: React.FC<HeaderProps> = ({
    undo,
    redo,
    historyIndex,
    historyLength,
    showGrid,
    setShowGrid,
    isSaving,
    activeProfile,
    setActiveProfile,
    currentPreset,
    setCurrentPreset,
    setShowVariantsModal,
    jsonInputRef,
    setShowExport,
    canvas
}) => {
    return (
        <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 bg-zinc-900/50 backdrop-blur-md z-10">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">I</div>
                    <h1 className="text-lg font-semibold tracking-tight">Imaginaria <span className="text-xs font-normal text-zinc-500 ml-2">OS</span></h1>
                </div>

                <div className="w-px h-6 bg-white/10" />

                <div className="flex items-center gap-2">
                    <button
                        onClick={undo}
                        disabled={historyIndex <= 0}
                        className="p-2 text-zinc-400 hover:text-white disabled:opacity-30 transition-colors"
                    >
                        <Undo2 size={18} />
                    </button>
                    <button
                        onClick={redo}
                        disabled={historyIndex >= historyLength - 1}
                        className="p-2 text-zinc-400 hover:text-white disabled:opacity-30 transition-colors"
                        title="Redo"
                    >
                        <Redo2 size={18} />
                    </button>

                    <div className="w-px h-4 bg-white/10 mx-1" />

                    <button
                        onClick={() => {
                            setShowGrid(!showGrid);
                            if (canvas) canvas.requestRenderAll();
                        }}
                        className={cn(
                            "p-2 transition-colors rounded-lg",
                            showGrid ? "text-indigo-400 bg-indigo-500/10" : "text-zinc-400 hover:text-white hover:bg-white/5"
                        )}
                        title="Toggle Grid"
                    >
                        <Grid3x3 size={18} />
                    </button>

                    <div className="flex items-center gap-2 ml-4 text-xs text-zinc-500">
                        {isSaving ? (
                            <>
                                <Loader2 size={14} className="animate-spin" />
                                <span>Saving...</span>
                            </>
                        ) : (
                            <>
                                <Save size={14} />
                                <span>Saved locally</span>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-zinc-800/50 px-3 py-1.5 rounded-full border border-white/5">
                    <UserCircle size={14} className="text-zinc-500" />
                    <select
                        className="bg-transparent text-sm outline-none cursor-pointer max-w-[120px] truncate"
                        value={activeProfile.id}
                        onChange={(e) => {
                            const profile = PROFILES.find(p => p.id === e.target.value);
                            if (profile) setActiveProfile(profile);
                        }}
                    >
                        {PROFILES.map(p => <option key={p.id} value={p.id} className="bg-zinc-900">{p.name}</option>)}
                    </select>
                </div>

                <div className="flex items-center gap-2 bg-zinc-800/50 px-3 py-1.5 rounded-full border border-white/5">
                    <Layout size={14} className="text-zinc-500" />
                    <select
                        className="bg-transparent text-sm outline-none cursor-pointer"
                        value={currentPreset.name}
                        onChange={(e) => {
                            const preset = PRESETS.find(p => p.name === e.target.value);
                            if (preset) setCurrentPreset(preset);
                        }}
                    >
                        {PRESETS.map(p => <option key={p.name} value={p.name} className="bg-zinc-900">{p.name}</option>)}
                    </select>
                </div>

                <button
                    onClick={() => setShowVariantsModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-full font-medium transition-all"
                >
                    <Wand2 size={16} className="text-purple-400" />
                    Bulk Generate
                </button>

                <button
                    onClick={() => jsonInputRef.current?.click()}
                    className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-full font-medium transition-all border border-white/5"
                >
                    <UploadCloud size={16} />
                    Load Project
                </button>

                <button
                    onClick={() => setShowExport(true)}
                    className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-all shadow-lg shadow-indigo-600/20"
                >
                    <DownloadCloud size={16} />
                    Export Design
                </button>
            </div>
        </header>
    );
};
