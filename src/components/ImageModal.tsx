import React, { useEffect, useState, useRef } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
  caption?: string;
}

export const ImageModal: React.FC<ImageModalProps> = ({
  isOpen,
  onClose,
  imageUrl,
  title,
  caption,
}) => {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setScale(1);
      setPan({ x: 0, y: 0 });
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleZoomIn = () => {
    setScale((s) => Math.min(3.5, Number((s + 0.4).toFixed(2))));
  };

  const handleZoomOut = () => {
    setScale((s) => {
      const next = Math.max(1, Number((s - 0.4).toFixed(2)));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleReset = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || scale <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const maxOffset = (scale - 1) * 520;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragStartRef.current.panX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragStartRef.current.panY + dy)),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F160E]/92 backdrop-blur-md p-4 transition-all duration-300"
      onClick={onClose}
    >
      {/* Top bar controls */}
      <div
        className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 text-[#F4ECDD] z-20 pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-md truncate">
          <h4 className="text-sm font-semibold tracking-wide text-[#F4ECDD] truncate">{title}</h4>
          {caption && <p className="text-xs text-[#E6D5B8] truncate mt-0.5">{caption}</p>}
        </div>

        <div className="flex items-center gap-1.5 bg-[#2C1F14]/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#CDB083]/40 shrink-0">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={scale <= 1}
            className="p-1.5 hover:text-[#D6B56A] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            title="Thu nhỏ"
            aria-label="Thu nhỏ"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold text-[#F0D48C] tabular-nums min-w-[42px] text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={scale >= 3.5}
            className="p-1.5 hover:text-[#D6B56A] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            title="Phóng to"
            aria-label="Phóng to"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 hover:text-[#D6B56A] transition-colors cursor-pointer"
            title="Đặt lại"
            aria-label="Đặt lại"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-[#CDB083]/30 mx-1"></div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:text-red-400 transition-colors cursor-pointer"
            title="Đóng (ESC)"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Container with smooth zoom & drag pan */}
      <div
        onClick={(e) => e.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative max-w-6xl max-h-[85vh] w-full h-full flex items-center justify-center overflow-hidden p-2 select-none ${
          scale > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
        }`}
      >
        <img
          src={imageUrl}
          alt={title}
          draggable={false}
          referrerPolicy="no-referrer"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
            transformOrigin: 'center center',
          }}
          className={`max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl ${
            isDragging ? '' : 'transition-transform duration-200 ease-out'
          }`}
        />
      </div>

      {/* Bottom hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[#CDB083]/85 text-xs tracking-wider uppercase pointer-events-none text-center px-4">
        {scale > 1 ? 'Kéo ảnh để di chuyển · Nhấn ESC để đóng' : 'Nhấn ESC hoặc nhấp ra ngoài để đóng'}
      </div>
    </div>
  );
};
