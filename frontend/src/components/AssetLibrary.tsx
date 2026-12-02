import React from 'react';
import {
    Trash2,
    Upload,
    Plus,
    AlertCircle,
    Layout,
    Sparkles,
    Search,
    Loader2,
    Globe,
    Link as LinkIcon
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../utils/cn';
import { TEMPLATES } from '../utils/constants';

interface AssetLibraryProps {
    showAssets: boolean;
    setShowAssets: (show: boolean) => void;
    assetTab: 'local' | 'brand' | 'web' | 'url' | 'templates';
    setAssetTab: (tab: any) => void;
    fileInputRef: React.RefObject<HTMLInputElement>;
    handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
    serverAssets: string[];
    addAssetToCanvas: (url: string) => void;
    applyTemplate: (template: any) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    searchWebImages: () => void;
    isSearching: boolean;
    searchResults: any[];
    imageUrlInput: string;
    setImageUrlInput: (url: string) => void;
    brandAssets: any[];
}

export const AssetLibrary: React.FC<AssetLibraryProps> = ({
    showAssets,
    setShowAssets,
    assetTab,
    setAssetTab,
    fileInputRef,
    handleImageUpload,
    serverAssets,
    addAssetToCanvas,
    applyTemplate,
    searchQuery,
    setSearchQuery,
    searchWebImages,
    isSearching,
    searchResults,
    imageUrlInput,
    setImageUrlInput,
    brandAssets,
}) => {
    return (
        <AnimatePresence>
            {showAssets && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6" onClick={() => setShowAssets(false)}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="p-6 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <h3 className="text-xl font-semibold">Content Library</h3>
                                <div className="flex bg-zinc-800 p-1 rounded-xl">
                                    {['local', 'brand', 'templates', 'web', 'url'].map(tab => (
                                        <button key={tab} onClick={() => setAssetTab(tab)} className={cn("px-4 py-1.5 rounded-lg text-xs font-medium transition-all capitalize", assetTab === tab ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300")}> {tab === 'brand' ? 'Memory' : tab} </button>
                                    ))}
                                </div>
                            </div>
                            <button onClick={() => setShowAssets(false)} className="p-2 hover:bg-white/5 rounded-full"><Trash2 size={20} className="rotate-45" /></button>
                        </div>

                        <div className="p-6 overflow-y-auto flex-1">
                            {assetTab === 'local' && (
                                <div className="space-y-6">
                                    <div className="w-full border-2 border-dashed border-white/10 hover:border-indigo-500/50 bg-zinc-800/50 hover:bg-zinc-800 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all" onClick={() => fileInputRef.current?.click()}>
                                        <div className="w-12 h-12 bg-indigo-600/20 rounded-full flex items-center justify-center text-indigo-400"><Upload size={24} /></div>
                                        <div className="text-center"><p className="font-medium">Upload from PC</p><p className="text-xs text-zinc-500 mt-1">Images up to 10MB</p></div>
                                        <input type="file" ref={fileInputRef} className="hidden" onChange={handleImageUpload} accept="image/*" />
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        {serverAssets.map(asset => (
                                            <div key={asset} className="group relative aspect-square bg-zinc-800 rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-indigo-500/50 transition-all" onClick={() => addAssetToCanvas(asset)}>
                                                <img src={asset} className="w-full h-full object-contain p-4" referrerPolicy="no-referrer" />
                                                <div className="absolute inset-0 bg-indigo-600/20 opacity-0 group-hover:opacity-100 flex items-center justify-center"><Plus size={24} className="text-white" /></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {assetTab === 'brand' && (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="w-full border-2 border-dashed border-white/10 hover:border-indigo-500/50 bg-zinc-800/50 hover:bg-zinc-800 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all min-h-[140px]" onClick={() => fileInputRef.current?.click()}>
                                            <Plus size={20} className="text-indigo-400" />
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Add Brand Asset</p>
                                        </div>
                                        {brandAssets.map((asset: any) => (
                                            <div key={asset.id} className="group relative aspect-square bg-zinc-800 rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-indigo-500/50 transition-all" onClick={() => addAssetToCanvas(asset.data)}>
                                                <img src={asset.data} className="w-full h-full object-contain p-4" referrerPolicy="no-referrer" />
                                                <div className="absolute inset-0 bg-indigo-600/20 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                                                    <Plus size={24} className="text-white" />
                                                </div>
                                                <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <p className="text-[8px] text-white truncate text-center">{asset.name}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {assetTab === 'templates' && (
                                <div className="grid grid-cols-2 gap-6">
                                    {TEMPLATES.map(template => (
                                        <div key={template.name} className="group relative aspect-video bg-zinc-800 rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-indigo-500/50 transition-all p-4 flex flex-col justify-between" onClick={() => applyTemplate(template)}>
                                            <div className="flex-1 flex items-center justify-center"><Layout size={48} className="text-zinc-700 group-hover:text-indigo-500/50" /></div>
                                            <div className="mt-4"><p className="text-sm font-semibold">{template.name}</p></div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {/* ... web and url ... */}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
