import React, { useState } from 'react';
import { Trees, Image as ImageIcon, ZoomIn } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  allowZoom?: boolean;
  onZoom?: () => void;
  aspectRatioClass?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = 'Khu Đô Thị ARA',
  fallbackTitle,
  allowZoom = false,
  onZoom,
  aspectRatioClass = 'aspect-video',
  className = '',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (hasError || !src) {
    return (
      <div
        className={`relative w-full ${aspectRatioClass} bg-gradient-to-br from-[#2C1F14] via-[#3F2E1F] to-[#2C1F14] flex flex-col items-center justify-center p-6 text-center overflow-hidden rounded-xl border border-[#CDB083]/35 ${className}`}
      >
        <div className="absolute inset-0 ara-lattice-dark opacity-70"></div>
        <div className="relative z-10 w-12 h-12 rounded-full bg-[#3F2E1F] flex items-center justify-center text-[#D6B56A] mb-3 border border-[#CDB083]/40">
          <Trees className="w-6 h-6 text-[#D6B56A]" />
        </div>
        <p className="relative z-10 text-[#F4ECDD] font-semibold text-sm max-w-xs leading-snug">
          {fallbackTitle || alt}
        </p>
        <span className="relative z-10 text-[#D6B56A] text-xs mt-1 font-medium">
          Khu Đô Thị ARA
        </span>
      </div>
    );
  }

  return (
    <div className={`relative group overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-[#3F2E1F]/25 backdrop-blur-xs animate-pulse flex items-center justify-center z-10">
          <ImageIcon className="w-6 h-6 text-[#9A7340]/60" />
        </div>
      )}
      <img
        src={src}
        alt={alt || 'Phối cảnh dự án Khu Đô Thị Ara'}
        referrerPolicy="no-referrer"
        loading={props.loading ?? 'lazy'}
        decoding="async"
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setHasError(true);
          setIsLoading(false);
        }}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
          allowZoom ? 'group-hover:scale-105 cursor-pointer' : ''
        }`}
        onClick={allowZoom && onZoom ? onZoom : undefined}
        {...props}
      />
      {allowZoom && onZoom && (
        <button
          type="button"
          onClick={onZoom}
          aria-label="Xem ảnh phóng to"
          className="absolute bottom-3 right-3 p-2 rounded-full bg-[#2C1F14]/75 hover:bg-[#9A7340] text-[#F4ECDD] backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md flex items-center gap-1.5 text-xs font-medium border border-[#CDB083]/35 cursor-pointer"
        >
          <ZoomIn className="w-3.5 h-3.5" />
          <span>Phóng to</span>
        </button>
      )}
    </div>
  );
};
