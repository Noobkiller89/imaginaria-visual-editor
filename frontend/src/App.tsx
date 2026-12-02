// Refreshed version
import React, { useEffect, useRef, useState } from 'react';
import { Canvas, FabricImage, IText, Rect, Circle, Triangle, Line, Polyline, filters, PencilBrush, CircleBrush, SprayBrush } from 'fabric';
import { saveAs } from 'file-saver';
import { toast, Toaster } from 'react-hot-toast';
import { Header } from './components/Header';
import { Toolbar } from './components/Toolbar';
import { AssetLibrary } from './components/AssetLibrary';
import { ExportModal } from './components/ExportModal';
import { Inspector } from './components/Inspector';
import { LayersPanel } from './components/LayersPanel';
import { PRESETS, PROFILES } from './utils/constants';
import { Layer, Profile, Preset } from './types';

export default function App() {
  // --- States ---
  const [canvas, setCanvas] = useState<Canvas | null>(null);
  const [selectedObject, setSelectedObject] = useState<any>(null);
  const [layers, setLayers] = useState<Layer[]>([]);
  const [currentPreset, setCurrentPreset] = useState<Preset>(PRESETS[0]);
  const [activeProfile, setActiveProfile] = useState<Profile>(PROFILES[0]);
  const [dominantColors, setDominantColors] = useState<string[]>([]);

  // UI States
  const [showAssets, setShowAssets] = useState(false);
  const [assetTab, setAssetTab] = useState<'local' | 'brand' | 'web' | 'url' | 'templates'>('local');
  const [showExport, setShowExport] = useState(false);
  const [showVariantsModal, setShowVariantsModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isRendering, setIsRendering] = useState(false);
  const [isPanningMode, setIsPanningMode] = useState(false);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [isCroppingMode, setIsCroppingMode] = useState(false);
  const [brushColor, setBrushColor] = useState('#3b82f6');
  const [brushWidth, setBrushWidth] = useState(5);
  const [brushType, setBrushType] = useState('Pencil');
  const [qrCodeData, setQrCodeData] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [serverAssets, setServerAssets] = useState<string[]>([]);
  const [brandAssets, setBrandAssets] = useState<any[]>([]);
  const [editingLayerId, setEditingLayerId] = useState<string | null>(null);

  // Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const jsonInputRef = useRef<HTMLInputElement>(null);
  const projectId = useRef('project_' + Date.now());

  // --- Core Lifecycle ---
  useEffect(() => {
    if (!canvasRef.current) return;

    const fabricCanvas = new Canvas(canvasRef.current, {
      width: currentPreset.width,
      height: currentPreset.height,
      backgroundColor: '#ffffff',
      preserveObjectStacking: true,
    });

    setCanvas(fabricCanvas);
    fitCanvasToScreen(fabricCanvas);

    // Event Handlers
    fabricCanvas.on('selection:created', (e) => setSelectedObject(e.selected?.[0]));
    fabricCanvas.on('selection:updated', (e) => setSelectedObject(e.selected?.[0]));
    fabricCanvas.on('selection:cleared', () => setSelectedObject(null));
    fabricCanvas.on('object:modified', () => {
      updateLayers(fabricCanvas);
      saveHistory(fabricCanvas);
    });
    fabricCanvas.on('object:added', () => updateLayers(fabricCanvas));
    fabricCanvas.on('object:removed', () => updateLayers(fabricCanvas));

    fetchBrandAssets();
    fetchServerAssets();

    return () => {
      fabricCanvas.dispose();
    };
  }, []);

  // Update canvas size when preset changes
  useEffect(() => {
    if (canvas) {
      canvas.setDimensions({ width: currentPreset.width, height: currentPreset.height });
      fitCanvasToScreen(canvas);
      canvas.renderAll();
    }
  }, [currentPreset, canvas]);

  // --- Logic Wrappers ---
  const fitCanvasToScreen = (c: Canvas) => {
    if (!containerRef.current) return;
    const padding = 64;
    const containerW = containerRef.current.clientWidth - padding;
    const containerH = containerRef.current.clientHeight - padding;

    const scale = Math.min(containerW / currentPreset.width, containerH / currentPreset.height, 1);
    c.setZoom(scale);
    c.setDimensions({ width: currentPreset.width * scale, height: currentPreset.height * scale });
  };

  const updateLayers = (c: Canvas) => {
    const objects = [...c.getObjects()].reverse();
    const layerData: Layer[] = objects.map((obj: any) => ({
      id: obj.id || (obj.id = 'layer_' + Math.random().toString(36).substr(2, 9)),
      name: obj.name || (obj.type === 'i-text' ? obj.text : obj.type),
      type: obj.type,
      visible: obj.visible,
      locked: obj.lockMovementX,
      thumbnail: obj.toDataURL({ width: 50, height: 50 })
    }));
    setLayers(layerData);
  };

  const saveHistory = (c: Canvas) => {
    setIsSaving(true);
    const json = c.toJSON();
    fetch('/api/projects/auto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: projectId.current, name: 'Imaginaria Project', state: json })
    }).finally(() => setTimeout(() => setIsSaving(false), 500));
  };

  const handleExport = async () => {
    if (!canvas) return;
    setIsRendering(true);
    const dataURL = canvas.toDataURL({ multiplier: 2 });

    try {
      const response = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataUrl: dataURL, format: 'png' })
      });
      const result = await response.json();
      if (result.success) {
        toast.success('Design saved to server assets');
        fetchServerAssets();
      }
    } catch (err) {
      toast.error('Failed to save to server');
    }

    setIsRendering(false);
    setShowExport(false);
  };

  const fetchBrandAssets = async () => {
    try {
      const response = await fetch('/api/brand');
      const data = await response.json();
      setBrandAssets(data);
    } catch (err) {
      console.error('Failed to fetch brand assets');
    }
  };

  const fetchServerAssets = async () => {
    try {
      const response = await fetch('/api/assets');
      const data = await response.json();
      setServerAssets(data);
    } catch (err) {
      console.error('Failed to fetch assets');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (f) => {
      const dataUrl = f.target?.result as string;

      if (assetTab === 'brand') {
        const name = prompt('Asset Name:', file.name) || file.name;
        try {
          const response = await fetch('/api/assets/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ dataUrl, name, type: 'asset' })
          });
          if (response.ok) {
            toast.success('Brand asset saved permanently');
            fetchBrandAssets();
          }
        } catch (err) {
          toast.error('Upload failed');
        }
      } else {
        // Just add to canvas temporary
        addAssetToCanvas(dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  const addAssetToCanvas = async (url: string) => {
    if (!canvas) return;
    try {
      const img = await FabricImage.fromURL(url, { crossOrigin: 'anonymous' });
      img.scaleToWidth(200);
      canvas.add(img);
      canvas.centerObject(img);
      canvas.setActiveObject(img);
      canvas.renderAll();
      updateLayers(canvas);
    } catch (err) {
      toast.error('Failed to load image');
      console.error(err);
    }
  };

  // --- Render ---
  return (
    <div className="flex flex-col h-screen w-full bg-[#0a0a0a] text-zinc-100 font-sans overflow-hidden">
      <Toaster position="bottom-center" />

      <Header
        canvas={canvas}
        undo={() => { }}
        redo={() => { }}
        historyIndex={0}
        historyLength={1}
        isSaving={isSaving}
        showGrid={false}
        setShowGrid={() => { }}
        activeProfile={activeProfile}
        setActiveProfile={setActiveProfile}
        currentPreset={currentPreset}
        setCurrentPreset={setCurrentPreset}
        setShowVariantsModal={setShowVariantsModal}
        setShowExport={setShowExport}
        jsonInputRef={jsonInputRef}
      />

      <div className="flex flex-1 overflow-hidden">
        <Toolbar
          canvas={canvas}
          setAssetTab={setAssetTab}
          setShowAssets={setShowAssets}
          fetchAssets={() => setShowAssets(true)}
          addText={() => { }}
          addRect={() => { }}
          addCircle={() => { }}
          addTriangle={() => { }}
          addStar={() => { }}
          addPolygon={() => { }}
          addLine={() => { }}
          addArrow={() => { }}
          setBackgroundColor={(color) => { if (canvas) { canvas.backgroundColor = color; canvas.renderAll(); } }}
          handleEyedropper={() => { }}
          qrCodeData={qrCodeData}
          setQrCodeData={setQrCodeData}
          addQrCode={() => { }}
          startPointCrop={() => setIsCroppingMode(true)}
          isCroppingMode={isCroppingMode}
          isPanningMode={isPanningMode}
          setIsPanningMode={setIsPanningMode}
          isDrawingMode={isDrawingMode}
          setIsDrawingMode={setIsDrawingMode}
          recenterCanvas={() => fitCanvasToScreen(canvas!)}
          handleClearCanvas={() => { }}
          activeProfile={activeProfile}
          dominantColors={dominantColors}
        />

        <main ref={containerRef} className="flex-1 relative flex items-center justify-center bg-[#050505] overflow-auto p-12">
          <div className="bg-white shadow-[0_0_100px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out"
            style={{ width: canvas?.width, height: canvas?.height }}>
            <canvas ref={canvasRef} />
          </div>
        </main>

        <aside className="w-80 border-l border-white/5 bg-[#0d0d0d] flex flex-col shadow-2xl z-20">
          <Inspector
            canvas={canvas}
            isDrawingMode={isDrawingMode}
            brushType={brushType}
            setBrushType={setBrushType}
            brushColor={brushColor}
            setBrushColor={setBrushColor}
            brushWidth={brushWidth}
            setBrushWidth={setBrushWidth}
            activeProfile={activeProfile}
            dominantColors={dominantColors}
            handleEyedropper={() => { }}
            selectedObject={selectedObject}
            saveHistory={() => saveHistory(canvas!)}
            refineEdges={() => { }}
            suggestCopy={() => { }}
            isGeneratingCopy={false}
            isCroppingMode={isCroppingMode}
            startPointCrop={() => setIsCroppingMode(true)}
            applyImageFilter={() => { }}
            deleteSelected={() => { }}
            setSelectedObject={setSelectedObject}
          />
          <div className="h-px bg-white/5 w-full" />
          <LayersPanel
            layers={layers}
            selectedObject={selectedObject}
            canvas={canvas}
            editingLayerId={editingLayerId}
            setEditingLayerId={setEditingLayerId}
            updateLayers={updateLayers}
            moveLayerUp={() => { }}
            moveLayerDown={() => { }}
            duplicateLayer={() => { }}
            toggleVisibility={() => { }}
            toggleLock={() => { }}
            deleteLayer={() => { }}
          />
        </aside>
      </div>

      <AssetLibrary
        showAssets={showAssets}
        setShowAssets={setShowAssets}
        assetTab={assetTab as any}
        setAssetTab={setAssetTab}
        fileInputRef={fileInputRef}
        handleImageUpload={handleImageUpload}
        serverAssets={serverAssets}
        addAssetToCanvas={addAssetToCanvas}
        applyTemplate={() => { }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchWebImages={() => { }}
        isSearching={isSearching}
        searchResults={searchResults}
        imageUrlInput={imageUrlInput}
        setImageUrlInput={setImageUrlInput}
        brandAssets={brandAssets}
      />

      <ExportModal
        showExport={showExport}
        setShowExport={setShowExport}
        exportFormat="png"
        setExportFormat={() => { }}
        exportMultiplier={2}
        setExportMultiplier={() => { }}
        exportQuality={0.9}
        setExportQuality={() => { }}
        currentPreset={currentPreset}
        handleExport={handleExport}
      />
    </div>
  );
}
