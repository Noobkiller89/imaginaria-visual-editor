import React from 'react';
import { Layers, ArrowUp, ArrowDown, Copy, Eye, EyeOff, Lock, Unlock, Trash2, Edit2, Type as TypeIcon } from 'lucide-react';
import { cn } from '../utils/cn';
import { Layer } from '../types';

interface LayersPanelProps {
    layers: Layer[];
    selectedObject: any;
    canvas: any;
    editingLayerId: string | null;
    setEditingLayerId: (id: string | null) => void;
    updateLayers: (canvas: any) => void;
    moveLayerUp: (idx: number) => void;
    moveLayerDown: (idx: number) => void;
    duplicateLayer: (idx: number) => void;
    toggleVisibility: (idx: number) => void;
    toggleLock: (idx: number) => void;
    deleteLayer: (idx: number) => void;
}

export const LayersPanel: React.FC<LayersPanelProps> = ({
    layers,
    selectedObject,
    canvas,
    editingLayerId,
    setEditingLayerId,
    updateLayers,
    moveLayerUp,
    moveLayerDown,
    duplicateLayer,
    toggleVisibility,
    toggleLock,
    deleteLayer
}) => {
    return (
        <div className="flex-1 flex flex-col overflow-hidden">
            <div className="p-6 pb-2 flex items-center justify-between text-zinc-400">
                <div className="flex items-center gap-2">
                    <Layers size={16} />
                    <h2 className="text-xs font-bold uppercase tracking-widest">Layers</h2>
                </div>
                <span className="text-[10px] bg-zinc-800 px-2 py-0.5 rounded-full">{layers.length}</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {layers.map((layer, idx) => (
                    <div
                        key={layer.id}
                        className={cn(
                            "group flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer",
                            selectedObject && (selectedObject as any).id === layer.id
                                ? "bg-indigo-600/10 border-indigo-500/50"
                                : "bg-zinc-800/30 border-white/5 hover:bg-zinc-800/50"
                        )}
                        onClick={() => {
                            if (!canvas) return;
                            const objects = [...canvas.getObjects()].reverse();
                            canvas.setActiveObject(objects[idx]);
                            canvas.requestRenderAll();
                        }}
                    >
                        <div className="w-10 h-10 bg-zinc-900 rounded-lg overflow-hidden border border-white/5 flex items-center justify-center">
                            {layer.thumbnail ? (
                                <img src={layer.thumbnail} alt="" className="w-full h-full object-contain" />
                            ) : (
                                <div className="w-4 h-4 bg-zinc-700 rounded-sm" />
                            )}
                        </div>

                        <div className="flex-1 min-w-0">
                            {editingLayerId === layer.id ? (
                                <input
                                    type="text"
                                    className="w-full bg-zinc-800 border border-indigo-500 rounded px-2 py-1 text-xs outline-none text-white"
                                    value={layer.type === 'i-text' || layer.type === 'textbox' ? ([...(canvas?.getObjects() || [])].reverse()[idx] as any)?.text || '' : layer.name}
                                    autoFocus
                                    onBlur={() => setEditingLayerId(null)}
                                    onChange={(e) => {
                                        const newValue = e.target.value;
                                        const objects = canvas ? [...canvas.getObjects()].reverse() : [];
                                        if (objects && objects[idx]) {
                                            if (layer.type === 'i-text' || layer.type === 'textbox') {
                                                (objects[idx] as any).set('text', newValue);
                                                (objects[idx] as any).setCoords();
                                            } else {
                                                (objects[idx] as any).set('name', newValue);
                                            }
                                            canvas.renderAll();
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            setEditingLayerId(null);
                                            updateLayers(canvas!);
                                        }
                                    }}
                                />
                            ) : (
                                <div className="flex items-center justify-between group/name">
                                    <div className="flex-1 min-w-0" onDoubleClick={() => setEditingLayerId(layer.id)}>
                                        <p className="text-xs font-medium truncate text-zinc-200">{layer.name}</p>
                                        <p className="text-[10px] text-zinc-500 uppercase flex items-center gap-1">
                                            {layer.type === 'i-text' || layer.type === 'textbox' ? <TypeIcon size={10} /> : null}
                                            {layer.type}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={(e) => { e.stopPropagation(); moveLayerUp(idx); }} className="p-1.5 hover:bg-white/10 rounded-md text-zinc-400" title="Bring Forward">
                                <ArrowUp size={14} />
                            </button>
                            <button onClick={(e) => { e.stopPropagation(); moveLayerDown(idx); }} className="p-1.5 hover:bg-white/10 rounded-md text-zinc-400" title="Send Backward">
                                <ArrowDown size={14} />
                            </button>
                            <button onClick={(e) => { e.stopPropagation(); toggleVisibility(idx); }} className="p-1.5 hover:bg-white/10 rounded-md text-zinc-400">
                                {layer.visible ? <Eye size={14} /> : <EyeOff size={14} className="text-red-500" />}
                            </button>
                            <button onClick={(e) => { e.stopPropagation(); toggleLock(idx); }} className="p-1.5 hover:bg-white/10 rounded-md text-zinc-400">
                                {layer.locked ? <Lock size={14} className="text-amber-500" /> : <Unlock size={14} />}
                            </button>
                            <button onClick={(e) => { e.stopPropagation(); deleteLayer(idx); }} className="p-1.5 hover:bg-red-500/20 rounded-md text-red-400">
                                <Trash2 size={14} />
                            </button>
                        </div>
                    </div>
                ))}
                {layers.length === 0 && (
                    <div className="py-12 text-center text-zinc-600">
                        <p className="text-sm">No layers yet</p>
                    </div>
                )}
            </div>
        </div>
    );
};
