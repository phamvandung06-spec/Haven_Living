import React, { useState, useRef } from 'react';
import { Maximize2, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { MAP_IMAGES, PROJECT_DETAILS } from '../data/projectData';
import { trackSeoEvent } from '../utils/analytics';

interface MasterPlanProps {
  onOpenConsultModal: () => void;
  onOpenImageModal: (url: string, title: string, caption?: string) => void;
  embeddedOnSubpage?: boolean;
}

export const MasterPlan: React.FC<MasterPlanProps> = ({
  onOpenImageModal,
  embeddedOnSubpage = false,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number }>({
    x: 0,
    y: 0,
    panX: 0,
    panY: 0,
  });

  const clampPan = (x: number, y: number, currentZoom: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    const maxX = rect ? ((currentZoom - 1) * rect.width) / 2 : (currentZoom - 1) * 320;
    const maxY = rect ? ((currentZoom - 1) * rect.height) / 2 : (currentZoom - 1) * 220;
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };

  const handleZoomIn = () => {
    setZoom((prev) => {
      const next = Math.min(3, Number((prev + 0.35).toFixed(2)));
      setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(1, Number((prev - 0.35).toFixed(2)));
      if (next <= 1) {
        setPan({ x: 0, y: 0 });
      } else {
        setPan((p) => clampPan(p.x, p.y, next));
      }
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    if ((e.target as HTMLElement).closest('button')) return;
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
    if (!isDragging || zoom <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan(clampPan(dragStartRef.current.panX + dx, dragStartRef.current.panY + dy, zoom));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleOpenFullscreen = () => {
    onOpenImageModal(
      MAP_IMAGES.masterPlan,
      'Mặt Bằng Tổng Thể Khu Đô Thị ARA',
      'Quy mô 19,3 ha · 1.305 sản phẩm · Trục đường nội bộ 12m – 22m trải nhựa hoàn thiện điện âm'
    );
  };

  return (
    <section
      id="mat-bang"
      className={`${
        embeddedOnSubpage ? 'py-10' : 'py-20'
      } bg-gradient-to-b from-[#2C1F14] via-[#3F2E1F] to-[#2C1F14] text-[#F4ECDD] relative overflow-hidden`}
    >
      <div className="absolute inset-0 ara-lattice-dark opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!embeddedOnSubpage && (
          <div className="max-w-4xl mx-auto text-center mb-12">
            <span className="inline-block text-xs font-semibold tracking-[0.22em] text-[#D6B56A] uppercase mb-3">
              MẶT BẰNG &amp; THIẾT KẾ KIẾN TRÚC
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FAF6EE] tracking-tight font-serif text-balance leading-tight">
              Quy Mô Và Mặt Bằng Khu Đô Thị ARA Bình Minh
            </h2>
            <p className="mt-5 text-[#F4ECDD]/90 text-sm sm:text-base leading-relaxed bg-[#24180F]/75 border border-[#CDB083]/35 rounded-xl p-5 text-left">
              <strong className="text-[#F0D48C]">Mặt bằng Khu Đô Thị ARA</strong> được quy hoạch trên tổng quỹ đất{' '}
              <strong className="text-[#F0D48C]">19,3 ha (193.319,7 m²)</strong> gồm 1.305 sản phẩm nhà phố 1 trệt 2 lầu, shophouse thương mại và 310 căn nhà ở xã hội thấp tầng với diện tích lô đa dạng 60m² – 100m². Hệ thống đường nội bộ bàn cờ rộng 12m – 22m trải nhựa, điện âm 100% kết nối trực tiếp đại lộ NE3 (22m) và ĐT741.
            </p>
          </div>
        )}

        {/* Clean Masterplan Showcase Card */}
        <div className="rounded-2xl overflow-hidden border border-[#CDB083]/40 bg-[#2C1F14] shadow-2xl">
          {/* Interactive Zoomable / Pannable Map Surface */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className={`relative w-full overflow-hidden bg-[#F4ECDD] select-none ${
              zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
            }`}
          >
            {/* Floating Zoom & Fullscreen Controls (Top Right) */}
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
              <div className="inline-flex items-center gap-0.5 bg-[#3F2E1F]/90 backdrop-blur-md border border-[#CDB083]/45 rounded-full p-1 shadow-lg">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= 1}
                  className="p-1.5 rounded-full text-[#FAF6EE] hover:bg-[#9A7340] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  title="Thu nhỏ"
                  aria-label="Thu nhỏ sơ đồ"
                >
                  <ZoomOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
                <span className="px-1.5 text-[11px] font-semibold text-[#F0D48C] tabular-nums min-w-[40px] text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= 3}
                  className="p-1.5 rounded-full text-[#FAF6EE] hover:bg-[#9A7340] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  title="Phóng to"
                  aria-label="Phóng to sơ đồ"
                >
                  <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    className="p-1.5 rounded-full text-[#FAF6EE] hover:bg-[#9A7340] transition-colors cursor-pointer"
                    title="Đặt lại kích thước"
                    aria-label="Đặt lại kích thước sơ đồ"
                  >
                    <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleOpenFullscreen}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#3F2E1F]/90 hover:bg-[#9A7340] text-[#FAF6EE] border border-[#CDB083]/45 backdrop-blur-md text-xs font-semibold shadow-lg transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Phóng to sơ đồ</span>
              </button>
            </div>

            {/* Subtle pan hint when zoomed in */}
            {zoom > 1 && (
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-20 px-3 py-1 rounded-full bg-[#2C1F14]/85 border border-[#CDB083]/40 text-[11px] text-[#F0D48C] backdrop-blur-sm pointer-events-none">
                Kéo ảnh để di chuyển · Nhấn thu nhỏ hoặc đặt lại
              </div>
            )}

            <div
              onClick={() => {
                if (zoom === 1) handleOpenFullscreen();
              }}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
              }}
              className={`w-full flex items-center justify-center ${
                isDragging ? '' : 'transition-transform duration-300 ease-out'
              }`}
            >
              <img
                src={MAP_IMAGES.masterPlan}
                alt="Sơ đồ mặt bằng tổng thể phân lô 1/500 Khu Đô Thị ARA Bình Minh quy mô 19,3 ha"
                width={2200}
                height={1400}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="w-full h-auto max-h-[720px] object-contain block"
              />
            </div>
          </div>

          {/* Bottom Summary Bar & Zalo CTA */}
          <div className="px-5 py-4 sm:px-6 sm:py-4 bg-[#2C1F14] border-t border-[#CDB083]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#E6D5B8] text-center sm:text-left leading-relaxed">
              Quy mô 19,3 ha · 1.305 sản phẩm · Trục đường nội bộ 12m – 22m trải nhựa hoàn thiện điện âm
            </p>
            <a
              href={PROJECT_DETAILS.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSeoEvent('click_masterplan', { source_section: 'masterplan_cta' })}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-gradient-to-r from-[#B48E55] to-[#C8A46B] hover:brightness-110 text-[#FAF6EE] text-xs sm:text-sm font-semibold shadow-md transition-all shrink-0 cursor-pointer"
            >
              Liên Hệ Chọn Vị Trí Đẹp Nhất
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
