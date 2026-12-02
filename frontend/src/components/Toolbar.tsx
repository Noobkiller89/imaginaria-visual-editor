import React, { useState } from 'react';
import {
    Layout,
    Search,
    Plus,
    Type,
    Shapes,
    Square,
    Circle as CircleIcon,
    Triangle as TriangleIcon,
    Star,
    Hexagon,
    Minus,
    ArrowRight,
    PaintBucket,
    Pipette,
    QrCode,
    Scissors,
    MousePointer2,
    Hand,
    LocateFixed,
    PenTool,
    Trash2
} from 'lucide-react';
import { ToolButton } from './ToolButton';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../utils/cn';
import { Profile } from '../types';

interface ToolbarProps {
    setAssetTab: (tab: any) => void;
    setShowAssets: (show: boolean) => void;
    fetchAssets: () => void;
    addText: () => void;
    addRect: () => void;
    addCircle: () => void;
    addTriangle: () => void;
    addStar: () => void;
    addPolygon: () => void;
    addLine: () => void;
    addArrow: () => void;
    setBackgroundColor: (color: string) => void;
    handleEyedropper: (cb: (color: string) => void) => void;
    qrCodeData: string;
    setQrCodeData: (data: string) => void;
    addQrCode: () => void;
    startPointCrop: () => void;
    isCroppingMode: boolean;
    isPanningMode: boolean;
    setIsPanningMode: (mode: boolean) => void;
    isDrawingMode: boolean;
    setIsDrawingMode: (mode: boolean) => void;
    recenterCanvas: () => void;
    handleClearCanvas: () => void;
    activeProfile: Profile;
    dominantColors: string[];
    canvas: any;
}

export const Toolbar: React.FC<ToolbarProps> = ({
    setAssetTab,
    setShowAssets,
    fetchAssets,
    addText,
    addRect,
    addCircle,
    addTriangle,
    addStar,
    addPolygon,
    addLine,
    addArrow,
    setBackgroundColor,
    handleEyedropper,
    qrCodeData,
    setQrCodeData,
    addQrCode,
    startPointCrop,
    isCroppingMode,
    isPanningMode,
    setIsPanningMode,
    isDrawingMode,
    setIsDrawingMode,
    recenterCanvas,
    handleClearCanvas,
    activeProfile,
    dominantColors,
    canvas
}) => {
    const [showShapesMenu, setShowShapesMenu] = useState(false);
    const [showBgColorMenu, setShowBgColorMenu] = useState(false);
    const [showQrCodeMenu, setShowQrCodeMenu] = useState(false);

    return (
        <aside className="w-20 flex-shrink-0 border-r border-white/5 bg-zinc-900/50 backdrop-blur-xl flex flex-col items-center py-4 z-40 relative">
            <div className="flex-1 w-full overflow-y-auto hide-scrollbar flex flex-col items-center gap-4 px-2">
                <ToolButton icon={<Layout size={20} />} label="Templates" onClick={() => { setAssetTab('templates'); setShowAssets(true); }} />
                <ToolButton icon={<Search size={20} />} label="Search Web" onClick={() => { setAssetTab('web'); setShowAssets(true); }} />
                <div className="h-px w-8 bg-white/5 flex-shrink-0" />
                <ToolButton icon={<Plus size={20} />} label="Library" onClick={fetchAssets} />
                <div className="h-px w-8 bg-white/5 flex-shrink-0" />
                <ToolButton icon={<Type size={20} />} label="Text" onClick={addText} />

                <div className="relative">
                    <ToolButton
                        icon={<Shapes size={20} />}
                        label="Shapes"
                        active={showShapesMenu}
                        onClick={() => { setShowShapesMenu(!showShapesMenu); setShowBgColorMenu(false); setShowQrCodeMenu(false); }}
                    />
                    <AnimatePresence>
                        {showShapesMenu && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="fixed left-[84px] top-1/2 -translate-y-1/2 bg-zinc-900 border border-white/10 rounded-xl p-2 flex flex-col gap-2 shadow-xl z-50"
                            >
                                <ToolButton icon={<Square size={20} />} label="Rectangle" onClick={addRect} />
                                <ToolButton icon={<CircleIcon size={20} />} label="Circle" onClick={addCircle} />
                                <ToolButton icon={<TriangleIcon size={20} />} label="Triangle" onClick={addTriangle} />
                                <ToolButton icon={<Star size={20} />} label="Star" onClick={addStar} />
                                <ToolButton icon={<Hexagon size={20} />} label="Hexagon" onClick={addPolygon} />
                                <ToolButton icon={<Minus size={20} />} label="Line" onClick={addLine} />
                                <ToolButton icon={<ArrowRight size={20} />} label="Arrow" onClick={addArrow} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="relative">
                    <ToolButton
                        icon={<PaintBucket size={20} />}
                        label="Background"
                        active={showBgColorMenu}
                        onClick={() => { setShowBgColorMenu(!showBgColorMenu); setShowShapesMenu(false); setShowQrCodeMenu(false); }}
                    />
                    <AnimatePresence>
                        {showBgColorMenu && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="fixed left-[84px] top-1/2 -translate-y-1/2 bg-zinc-900 border border-white/10 rounded-xl p-4 shadow-xl z-50 w-48"
                            >
                                <h3 className="text-xs font-bold text-zinc-400 uppercase mb-3">Background Color</h3>
                                <div className="flex gap-2 flex-wrap mb-3">
                                    {Array.from(new Set([...activeProfile.colors, ...dominantColors, '#ffffff', '#000000', 'transparent'])).map(color => (
                                        <button
                                            key={color}
                                            className={cn("w-6 h-6 rounded-full border border-white/10", canvas?.backgroundColor === color && "ring-2 ring-indigo-500 ring-offset-2 ring-offset-zinc-900")}
                                            style={{ backgroundColor: color === 'transparent' ? '#333' : color, backgroundImage: color === 'transparent' ? 'repeating-linear-gradient(45deg, #444 25%, transparent 25%, transparent 75%, #444 75%, #444), repeating-linear-gradient(45deg, #444 25%, #333 25%, #333 75%, #444 75%, #444)' : 'none', backgroundPosition: '0 0, 4px 4px', backgroundSize: '8px 8px' }}
                                            onClick={() => setBackgroundColor(color)}
                                            title={color}
                                        />
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="color"
                                        className="flex-1 h-8 bg-zinc-800 border border-white/5 rounded cursor-pointer"
                                        onChange={(e) => setBackgroundColor(e.target.value)}
                                    />
                                    <button
                                        onClick={() => handleEyedropper(setBackgroundColor)}
                                        className="w-8 h-8 flex items-center justify-center bg-zinc-800 border border-white/5 rounded text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
                                        title="Pick color from screen"
                                    >
                                        <Pipette size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="relative">
                    <ToolButton
                        icon={<QrCode size={20} />}
                        label="QR Code"
                        active={showQrCodeMenu}
                        onClick={() => { setShowQrCodeMenu(!showQrCodeMenu); setShowShapesMenu(false); setShowBgColorMenu(false); }}
                    />
                    <AnimatePresence>
                        {showQrCodeMenu && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="fixed left-[84px] top-1/2 -translate-y-1/2 bg-zinc-900 border border-white/10 rounded-xl p-4 shadow-xl z-50 w-64"
                            >
                                <h3 className="text-xs font-bold text-zinc-400 uppercase mb-3">Generate QR Code</h3>
                                <input
                                    type="text"
                                    placeholder="Enter URL or Text..."
                                    value={qrCodeData}
                                    onChange={(e) => setQrCodeData(e.target.value)}
                                    className="w-full bg-zinc-800 border border-white/10 rounded-lg px-3 py-2 text-sm text-white mb-3 focus:outline-none focus:border-indigo-500"
                                    onKeyDown={(e) => e.key === 'Enter' && addQrCode()}
                                />
                                <button
                                    onClick={addQrCode}
                                    disabled={!qrCodeData}
                                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white rounded-lg text-sm font-medium transition-colors"
                                >
                                    Add to Canvas
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="h-px w-8 bg-white/5 flex-shrink-0" />
                <ToolButton
                    icon={<Scissors size={20} />}
                    label="Point Crop"
                    active={isCroppingMode}
                    onClick={startPointCrop}
                />
                <div className="h-px w-8 bg-white/5 flex-shrink-0" />
                <ToolButton
                    icon={<MousePointer2 size={20} />}
                    label="Select"
                    active={!isPanningMode && !isDrawingMode}
                    onClick={() => { setIsPanningMode(false); setIsDrawingMode(false); }}
                />
                <ToolButton
                    icon={<Hand size={20} />}
                    label="Pan (Hand)"
                    active={isPanningMode}
                    onClick={() => { setIsPanningMode(!isPanningMode); if (!isPanningMode) setIsDrawingMode(false); }}
                />
                <ToolButton icon={<LocateFixed size={20} />} label="Recenter" onClick={recenterCanvas} />
                <ToolButton
                    icon={<PenTool size={20} />}
                    label="Draw"
                    active={isDrawingMode}
                    onClick={() => { setIsDrawingMode(!isDrawingMode); if (isPanningMode) setIsPanningMode(false); }}
                />
                <div className="h-px w-8 bg-white/5 flex-shrink-0" />
                <ToolButton icon={<Trash2 size={20} />} label="Clear" onClick={handleClearCanvas} variant="danger" />
            </div>
        </aside>
    );
};
