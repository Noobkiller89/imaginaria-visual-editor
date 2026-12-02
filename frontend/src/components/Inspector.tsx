import React from 'react';
import {
    Settings,
    Wand2,
    FlipHorizontal,
    FlipVertical,
    Loader2,
    Pipette,
    Scissors,
    Trash2,
    Palette,
    Maximize
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../utils/cn';
import { Profile } from '../types';
import { CircleBrush, PencilBrush, SprayBrush, filters } from 'fabric';

interface InspectorProps {
    canvas: any;
    isDrawingMode: boolean;
    brushType: string;
    setBrushType: (type: string) => void;
    brushColor: string;
    setBrushColor: (color: string) => void;
    brushWidth: number;
    setBrushWidth: (width: number) => void;
    activeProfile: Profile;
    dominantColors: string[];
    handleEyedropper: (cb: (color: string) => void) => void;
    selectedObject: any;
    saveHistory: () => void;
    refineEdges: () => void;
    suggestCopy: () => void;
    isGeneratingCopy: boolean;
    isCroppingMode: boolean;
    startPointCrop: () => void;
    applyImageFilter: (type: string, value: number) => void;
    deleteSelected: () => void;
    setSelectedObject: (obj: any) => void;
}

export const Inspector: React.FC<InspectorProps> = ({
    canvas,
    isDrawingMode,
    brushType,
    setBrushType,
    brushColor,
    setBrushColor,
    brushWidth,
    setBrushWidth,
    activeProfile,
    dominantColors,
    handleEyedropper,
    selectedObject,
    saveHistory,
    refineEdges,
    suggestCopy,
    isGeneratingCopy,
    isCroppingMode,
    startPointCrop,
    applyImageFilter,
    deleteSelected,
    setSelectedObject
}) => {
    return (
        <div className="p-6 border-b border-white/5 flex-1 overflow-y-auto">
            <div className="flex items-center gap-2 mb-6 text-zinc-400">
                <Settings size={16} />
                <h2 className="text-xs font-bold uppercase tracking-widest">Properties</h2>
            </div>

            <AnimatePresence mode="wait">
                {isDrawingMode ? (
                    <motion.div
                        key="drawing-inspector"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                    >
                        <div className="space-y-3">
                            <label className="text-[10px] text-zinc-500 uppercase font-bold">Brush Type</label>
                            <div className="grid grid-cols-3 gap-2">
                                {['Pencil', 'Circle', 'Spray'].map(type => (
                                    <button key={type}
                                        onClick={() => {
                                            setBrushType(type);
                                            if (canvas) {
                                                if (type === 'Circle') canvas.freeDrawingBrush = new CircleBrush(canvas);
                                                else if (type === 'Spray') canvas.freeDrawingBrush = new SprayBrush(canvas);
                                                else canvas.freeDrawingBrush = new PencilBrush(canvas);
                                                canvas.freeDrawingBrush.color = brushColor;
                                                canvas.freeDrawingBrush.width = brushWidth;
                                            }
                                        }}
                                        className={cn(
                                            "py-2 text-xs rounded-lg transition-colors border",
                                            brushType === type ? "bg-indigo-600/20 border-indigo-500 text-indigo-400" : "bg-zinc-800 border-white/5 text-zinc-300 hover:bg-zinc-700"
                                        )}
                                    > {type} </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] text-zinc-500 uppercase font-bold">Brush Color</label>
                            <div className="flex gap-2 flex-wrap mb-3">
                                {Array.from(new Set([...activeProfile.colors, ...dominantColors, '#ffffff', '#000000'])).map(color => (
                                    <button key={color}
                                        className={cn("w-6 h-6 rounded-full border border-white/10", brushColor === color && "ring-2 ring-indigo-500 ring-offset-2 ring-offset-zinc-900")}
                                        style={{ backgroundColor: color }}
                                        onClick={() => {
                                            setBrushColor(color);
                                            if (canvas && canvas.freeDrawingBrush) canvas.freeDrawingBrush.color = color;
                                        }}
                                    />
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <input type="color" className="flex-1 h-10 bg-zinc-800 border border-white/5 rounded-lg cursor-pointer"
                                    value={brushColor} onChange={(e) => {
                                        setBrushColor(e.target.value);
                                        if (canvas && canvas.freeDrawingBrush) canvas.freeDrawingBrush.color = e.target.value;
                                    }}
                                />
                                <button onClick={() => handleEyedropper((color) => {
                                    setBrushColor(color);
                                    if (canvas && canvas.freeDrawingBrush) canvas.freeDrawingBrush.color = color;
                                })}
                                    className="w-10 h-10 flex items-center justify-center bg-zinc-800 border border-white/5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
                                > <Pipette size={18} /> </button>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] text-zinc-500 uppercase font-bold">Brush Width ({brushWidth}px)</label>
                            <input type="range" min="1" max="50" step="1" className="w-full accent-indigo-500" value={brushWidth}
                                onChange={(e) => {
                                    setBrushWidth(parseInt(e.target.value));
                                    if (canvas && canvas.freeDrawingBrush) canvas.freeDrawingBrush.width = parseInt(e.target.value);
                                }}
                            />
                        </div>
                    </motion.div>
                ) : selectedObject ? (
                    <motion.div key="inspector" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-[10px] text-zinc-500 uppercase font-bold">Opacity</label>
                            <input type="range" min="0" max="1" step="0.01" className="w-full accent-indigo-500" value={selectedObject.opacity}
                                onChange={(e) => {
                                    selectedObject.set('opacity', parseFloat(e.target.value));
                                    canvas?.requestRenderAll();
                                }}
                                onMouseUp={() => saveHistory()}
                            />
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] text-zinc-500 uppercase font-bold">Rotation</label>
                            <input type="range" min="0" max="360" step="1" className="w-full accent-indigo-500" value={selectedObject.angle || 0}
                                onChange={(e) => {
                                    selectedObject.set('angle', parseFloat(e.target.value));
                                    canvas?.requestRenderAll();
                                }}
                                onMouseUp={() => saveHistory()}
                            />
                        </div>

                        {(selectedObject.type === 'image' || selectedObject.type === 'FabricImage') && (
                            <div className="space-y-3">
                                <label className="text-[10px] text-zinc-500 uppercase font-bold">Image Actions</label>
                                <div className="flex gap-2">
                                    <button onClick={refineEdges} className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 rounded text-zinc-400 hover:text-white transition-colors text-xs flex items-center justify-center gap-2">
                                        <Wand2 size={14} /> Refine Edges
                                    </button>
                                    <button onClick={startPointCrop} className={cn("flex-1 py-2 rounded text-xs flex items-center justify-center gap-2 transition-colors border", isCroppingMode ? "bg-indigo-600/20 border-indigo-500 text-indigo-400" : "bg-zinc-800 border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-700")}>
                                        <Scissors size={14} /> Point Crop
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="flex gap-2">
                            <button onClick={() => { selectedObject.set('flipX', !selectedObject.flipX); canvas?.requestRenderAll(); saveHistory(); setSelectedObject({ ...selectedObject }); }} className={cn("flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-xs flex items-center justify-center gap-2 transition-colors", selectedObject.flipX && "bg-indigo-600/20 text-indigo-400")}> <FlipHorizontal size={14} /> Flip X </button>
                            <button onClick={() => { selectedObject.set('flipY', !selectedObject.flipY); canvas?.requestRenderAll(); saveHistory(); setSelectedObject({ ...selectedObject }); }} className={cn("flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-xs flex items-center justify-center gap-2 transition-colors", selectedObject.flipY && "bg-indigo-600/20 text-indigo-400")}> <FlipVertical size={14} /> Flip Y </button>
                        </div>

                        {selectedObject.type === 'i-text' && (
                            <div className="space-y-4">
                                <button onClick={suggestCopy} disabled={isGeneratingCopy} className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 disabled:opacity-50">
                                    {isGeneratingCopy ? <Loader2 size={14} className="animate-spin" /> : <Wand2 size={14} />}
                                    {isGeneratingCopy ? 'Generating...' : 'Suggest Copy (AI)'}
                                </button>
                                {/* ... existing text controls ... */}
                            </div>
                        )}

                        {(selectedObject.type === 'image' || selectedObject.type === 'FabricImage') && (
                            <div className="space-y-3 border-t border-white/5 pt-4">
                                <label className="text-[10px] text-zinc-500 uppercase font-bold">Filters</label>
                                {['Brightness', 'Contrast', 'Saturation', 'Blur'].map(f => (
                                    <div key={f} className="space-y-1">
                                        <div className="flex justify-between text-[10px] text-zinc-500"><span>{f}</span></div>
                                        <input type="range" min={f === 'Blur' ? 0 : -1} max={1} step="0.05" defaultValue="0" onChange={(e) => applyImageFilter(f, parseFloat(e.target.value))} className="w-full accent-indigo-500" />
                                    </div>
                                ))}
                            </div>
                        )}

                        <button onClick={deleteSelected} className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2">
                            <Trash2 size={14} /> Delete Layer
                        </button>
                    </motion.div>
                ) : (
                    <div className="h-40 flex flex-col items-center justify-center text-zinc-600 text-center">
                        <Maximize size={32} className="mb-4 opacity-20" />
                        <p className="text-sm">Select an object to edit its properties</p>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};
