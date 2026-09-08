import React, { useRef, useState } from 'react';
import { ImageTransform } from '../types';
import { ZoomIn, ZoomOut, Move, RotateCcw, Check, Sparkles, Maximize2 } from 'lucide-react';
import { getImageTransformStyle } from '../context/CustomizationContext';
import { audioEngine } from '../utils/audioEngine';

interface PicturePositionerProps {
  imageUrl: string;
  title?: string;
  initialTransform?: ImageTransform;
  aspectRatio?: 'circle' | 'card' | 'sleeve';
  onSave: (transform: ImageTransform) => void;
  onCancel?: () => void;
}

export default function PicturePositioner({
  imageUrl,
  title = 'Adjust Picture Framing & Position',
  initialTransform,
  aspectRatio = 'card',
  onSave,
  onCancel,
}: PicturePositionerProps) {
  const [transform, setTransform] = useState<ImageTransform>({
    x: initialTransform?.x ?? 50,
    y: initialTransform?.y ?? 50,
    scale: initialTransform?.scale ?? 1,
    fit: initialTransform?.fit ?? 'cover',
  });

  const frameRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Handle direct drag on preview frame
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromPointer(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromPointer(e);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const updateFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 100;
    const rawY = ((e.clientY - rect.top) / rect.height) * 100;
    const clampedX = Math.round(Math.max(0, Math.min(100, rawX)));
    const clampedY = Math.round(Math.max(0, Math.min(100, rawY)));
    setTransform(prev => ({ ...prev, x: clampedX, y: clampedY }));
  };

  const handleReset = () => {
    audioEngine.playTap();
    setTransform({ x: 50, y: 50, scale: 1, fit: 'cover' });
  };

  const handleSave = () => {
    audioEngine.playTap();
    onSave(transform);
  };

  // Framing aspect classes
  let frameClasses = 'w-64 h-44 rounded-xl'; // Card art default (approx 4:3)
  if (aspectRatio === 'circle') {
    frameClasses = 'w-48 h-48 rounded-full';
  } else if (aspectRatio === 'sleeve') {
    frameClasses = 'w-48 h-72 rounded-2xl';
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-col gap-4 text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Move size={16} className="text-amber-400" />
          <h4 className="text-xs font-black uppercase tracking-wider text-amber-300">
            {title}
          </h4>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
        >
          <RotateCcw size={12} />
          <span>Center Default</span>
        </button>
      </div>

      {/* Main Interactive Stage & Frame */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        
        {/* Interactive Drag Frame with crosshair guides */}
        <div className="flex flex-col items-center gap-2">
          <div
            ref={frameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className={`relative overflow-hidden bg-slate-950 border-2 border-amber-400/80 shadow-[0_0_20px_rgba(245,158,11,0.25)] cursor-grab active:cursor-grabbing select-none flex items-center justify-center ${frameClasses}`}
          >
            {/* The Image being positioned */}
            <img
              src={imageUrl}
              alt="Framing preview"
              className="w-full h-full pointer-events-none transition-none"
              style={getImageTransformStyle(transform)}
              referrerPolicy="no-referrer"
            />

            {/* Focal Point Indicator Crosshair */}
            <div
              className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 flex items-center justify-center transition-all duration-75"
              style={{ left: `${transform.x}%`, top: `${transform.y}%` }}
            >
              <div className="w-6 h-0.5 bg-amber-400 shadow-[0_0_4px_#f59e0b] absolute" />
              <div className="h-6 w-0.5 bg-amber-400 shadow-[0_0_4px_#f59e0b] absolute" />
              <div className="w-2.5 h-2.5 rounded-full border border-amber-300 bg-amber-400/40" />
            </div>

            {/* Framing helper grid */}
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-20 border border-white/20">
              <div className="border-r border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-b border-white" />
              <div className="border-r border-white" />
              <div className="border-r border-white" />
              <div />
            </div>
          </div>
          <span className="text-[10px] text-slate-400 font-mono text-center">
            Click & drag image to reposition focus ({transform.x}%, {transform.y}%)
          </span>
        </div>

        {/* Sliders & Precision Controls */}
        <div className="flex-1 w-full space-y-3.5">
          
          {/* Zoom / Scale */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-300 flex items-center gap-1">
                <ZoomIn size={13} className="text-amber-400" />
                Zoom / Scale
              </span>
              <span className="font-mono text-amber-300">{Math.round(transform.scale * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.05"
              value={transform.scale}
              onChange={(e) => setTransform(prev => ({ ...prev, scale: parseFloat(e.target.value) }))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex gap-1 mt-1">
              {[0.75, 1.0, 1.25, 1.5, 2.0].map((s) => (
                <button
                  key={s}
                  onClick={() => setTransform(prev => ({ ...prev, scale: s }))}
                  className={`text-[9px] px-2 py-0.5 rounded-md font-mono transition-colors cursor-pointer ${
                    transform.scale === s ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Pan X */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-300">Horizontal Pan (X)</span>
              <span className="font-mono text-amber-300">{transform.x}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={transform.x}
              onChange={(e) => setTransform(prev => ({ ...prev, x: parseInt(e.target.value) }))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Vertical Pan Y */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-300">Vertical Pan (Y)</span>
              <span className="font-mono text-amber-300">{transform.y}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={transform.y}
              onChange={(e) => setTransform(prev => ({ ...prev, y: parseInt(e.target.value) }))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Object Fit */}
          <div>
            <span className="text-xs font-bold text-slate-300 block mb-1">Fit Mode</span>
            <div className="flex gap-2">
              {(['cover', 'contain', 'fill'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setTransform(prev => ({ ...prev, fit: mode }))}
                  className={`flex-1 py-1 px-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    transform.fit === mode
                      ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {[
              { label: 'Center', x: 50, y: 50 },
              { label: 'Top', x: 50, y: 15 },
              { label: 'Bottom', x: 50, y: 85 },
              { label: 'Left', x: 15, y: 50 },
              { label: 'Right', x: 85, y: 50 },
            ].map((p) => (
              <button
                key={p.label}
                onClick={() => setTransform(prev => ({ ...prev, x: p.x, y: p.y }))}
                className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
        {onCancel && (
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
        >
          <Check size={14} strokeWidth={3} />
          <span>Save & Apply Framing</span>
        </button>
      </div>
    </div>
  );
}
