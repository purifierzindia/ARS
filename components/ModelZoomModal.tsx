import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  MessageCircle, 
  Phone, 
  Shield, 
  Droplets, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  Move
} from 'lucide-react';
import { ROModelItem, CONTACT_INFO, RO_MODELS } from '../constants';
import { Button } from './Button';

interface ModelZoomModalProps {
  model: ROModelItem;
  onClose: () => void;
  onSelectModel: (model: ROModelItem) => void;
}

export const ModelZoomModal: React.FC<ModelZoomModalProps> = ({ 
  model, 
  onClose, 
  onSelectModel 
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [is3DActive, setIs3DActive] = useState<boolean>(true);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [currentImageSrc, setCurrentImageSrc] = useState<string>(model.image || '');
  const [hasImageError, setHasImageError] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Sync image when model changes
  useEffect(() => {
    setCurrentImageSrc(model.image || '');
    setHasImageError(false);
    setZoomLevel(1);
    setTiltStyle({});
  }, [model]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        handleNextModel();
      } else if (e.key === 'ArrowLeft') {
        handlePrevModel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [model]);

  const currentIndex = RO_MODELS.findIndex(m => m.id === model.id);

  const handleNextModel = () => {
    const nextIndex = (currentIndex + 1) % RO_MODELS.length;
    onSelectModel(RO_MODELS[nextIndex]);
  };

  const handlePrevModel = () => {
    const prevIndex = (currentIndex - 1 + RO_MODELS.length) % RO_MODELS.length;
    onSelectModel(RO_MODELS[prevIndex]);
  };

  const handleImageError = () => {
    if (currentImageSrc === model.image && model.fallbackImage && model.fallbackImage !== model.image) {
      setCurrentImageSrc(model.fallbackImage);
    } else if (currentImageSrc.startsWith('/images/') && model.image && !model.image.startsWith('/images/')) {
      setCurrentImageSrc(model.image);
    } else {
      setHasImageError(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });

    if (is3DActive && zoomLevel === 1) {
      // Calculate 3D tilt coordinates
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      const rotateX = ((mouseY - centerY) / centerY) * -12; // tilt degrees
      const rotateY = ((mouseX - centerX) / centerX) * 12;

      setTiltStyle({
        transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.05, 1.05, 1.05)`,
        transition: 'transform 0.1s ease-out'
      });
    }
  };

  const handleMouseLeave = () => {
    if (is3DActive) {
      setTiltStyle({
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: 'transform 0.4s ease-out'
      });
    }
  };

  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 0.5, 3));
  const zoomOut = () => setZoomLevel(prev => Math.max(prev - 0.5, 1));
  const resetZoom = () => {
    setZoomLevel(1);
    setTiltStyle({});
  };

  const discount = Math.round(((model.originalPrice - model.price) / model.originalPrice) * 100);

  const getWhatsAppMessage = () => {
    const text = `Hi Flowlife / Aquafresh RO Shop, I inspected *${model.name} (${model.colorName})* in 3D Zoom view for *₹${model.price}*. Please share more photos and delivery schedule for Delhi NCR.`;
    return `${CONTACT_INFO.whatsappLink}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div 
      id="model-zoom-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        id="model-zoom-modal-card"
        className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600/30 border border-blue-400/40 p-1.5 rounded-xl text-blue-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base md:text-lg text-white">
                  {model.name}
                </h3>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  {model.colorName}
                </span>
                {model.badge && (
                  <span className="hidden sm:inline text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
                    {model.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 hidden sm:block">
                3D Pop-Out & Detail Zoom View • Move mouse to inspect purifier finish
              </p>
            </div>
          </div>

          {/* Close and Controls */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 mr-2 hidden md:inline">
              Model {currentIndex + 1} of {RO_MODELS.length}
            </span>
            <button
              id="zoom-modal-close-btn"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
              aria-label="Close Zoom Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          
          {/* Left / Center: Interactive Zoom Stage (7 cols) */}
          <div className="lg:col-span-7 bg-gradient-to-b from-slate-100 via-white to-blue-50/50 p-4 sm:p-6 flex flex-col justify-between items-center relative select-none border-b lg:border-b-0 lg:border-r border-slate-200">
            
            {/* Toolbar Buttons */}
            <div className="w-full flex items-center justify-between gap-2 z-20 mb-2">
              <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-xl border border-slate-200 shadow-xs">
                <button
                  id="zoom-in-btn"
                  onClick={zoomIn}
                  className="p-1.5 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-slate-700 min-w-[40px] text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  id="zoom-out-btn"
                  onClick={zoomOut}
                  className="p-1.5 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  id="zoom-reset-btn"
                  onClick={resetZoom}
                  className="p-1.5 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer ml-1 border-l border-slate-200"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 3D Pop / Tilt Toggle */}
              <div className="flex items-center gap-2">
                <button
                  id="toggle-3d-tilt-btn"
                  onClick={() => {
                    setIs3DActive(!is3DActive);
                    if (is3DActive) setTiltStyle({});
                  }}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                    is3DActive 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>3D Pop Effect: {is3DActive ? 'ON' : 'OFF'}</span>
                </button>
              </div>
            </div>

            {/* Central Interactive Zoom Viewport */}
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-full h-80 sm:h-96 md:h-[420px] relative rounded-2xl flex items-center justify-center overflow-hidden cursor-crosshair group/stage"
              style={{
                perspective: '1200px'
              }}
            >
              {/* Radial showroom glow */}
              <div className="absolute inset-0 bg-radial from-blue-500/10 via-transparent to-transparent pointer-events-none"></div>

              {/* Purifier High-Res Image with 3D Pop & Zoom */}
              {currentImageSrc && !hasImageError ? (
                <div 
                  className="relative w-full h-full flex items-center justify-center p-4"
                  style={zoomLevel === 1 ? tiltStyle : undefined}
                >
                  <img
                    id="zoomed-purifier-img"
                    src={currentImageSrc}
                    alt={`${model.name} ${model.colorName}`}
                    onError={handleImageError}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain transition-transform duration-150 drop-shadow-2xl rounded-xl"
                    style={{
                      transform: zoomLevel > 1 
                        ? `scale(${zoomLevel}) translate(${(50 - mousePos.x) * (zoomLevel - 1) * 0.4}%, ${(50 - mousePos.y) * (zoomLevel - 1) * 0.4}%)` 
                        : undefined,
                      transformOrigin: `${mousePos.x}% ${mousePos.y}%`
                    }}
                  />
                </div>
              ) : (
                <div className="text-center p-6 bg-slate-900 text-white rounded-2xl">
                  <Droplets className="w-12 h-12 text-blue-400 mx-auto mb-2 animate-bounce" />
                  <h4 className="font-bold">{model.name}</h4>
                  <p className="text-xs text-slate-400">{model.technology}</p>
                </div>
              )}

              {/* Dynamic 3D Pop Out floating tags */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 pointer-events-none">
                <span className="bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-extrabold text-blue-700 shadow-md border border-blue-100 flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-blue-600" />
                  {model.capacity} Storage Tank
                </span>
                <span className="bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-extrabold text-amber-700 shadow-md border border-amber-100 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-amber-500" />
                  1 Year Complete Warranty
                </span>
              </div>

              <div className="absolute top-4 right-4 z-10 pointer-events-none">
                <span className="bg-red-500 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-lg">
                  {discount}% OFF
                </span>
              </div>

              {/* Mouse Pan Hint on Hover */}
              <div className="absolute bottom-3 inset-x-0 flex justify-center pointer-events-none">
                <div className="bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5 opacity-80 group-hover/stage:opacity-100 transition-opacity">
                  <Move className="w-3 h-3 text-blue-400 animate-pulse" />
                  <span>Move mouse to pan & inspect • Click +/- to zoom closer</span>
                </div>
              </div>

              {/* Prev / Next Model Navigation Floating Buttons */}
              <button
                id="zoom-modal-prev-model"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevModel();
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-xl border border-slate-200 flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer z-30"
                title="Previous Model"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                id="zoom-modal-next-model"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextModel();
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-xl border border-slate-200 flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer z-30"
                title="Next Model"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Model Thumbnails Carousel for Quick Switch */}
            <div className="w-full mt-3 pt-3 border-t border-slate-200/80">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                  Browse All 16 Models:
                </span>
                <span className="text-[11px] text-blue-600 font-bold">
                  {model.name} ({model.colorName})
                </span>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {RO_MODELS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelectModel(item)}
                    className={`shrink-0 w-12 h-12 rounded-xl p-1 border transition-all cursor-pointer ${
                      item.id === model.id 
                        ? 'border-blue-600 ring-2 ring-blue-500/30 bg-blue-50 scale-105 shadow-sm' 
                        : 'border-slate-200 bg-white hover:border-slate-400 opacity-70 hover:opacity-100'
                    }`}
                    title={`${item.name} (${item.colorName}) - ₹${item.price}`}
                  >
                    <img 
                      src={item.image || item.fallbackImage} 
                      alt={item.name}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Model Specs, Pricing & Direct Action Buttons (5 cols) */}
          <div className="lg:col-span-5 p-5 sm:p-6 bg-white flex flex-col justify-between overflow-y-auto">
            
            <div className="space-y-4">
              
              {/* Price Callout */}
              <div className="bg-gradient-to-br from-blue-50 via-sky-50/50 to-emerald-50/30 p-4 rounded-2xl border border-blue-100">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-500 block">Factory Wholesale Price</span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-3xl font-black text-slate-900">
                        ₹{model.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-slate-400 line-through">
                        ₹{model.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-300/80 px-2.5 py-1 rounded-lg shadow-xs">
                    Save ₹{(model.originalPrice - model.price).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="mt-2 text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Free Same-Day Delivery & Installation in Delhi NCR</span>
                </div>
              </div>

              {/* Quick Specs Highlight Box */}
              <div className="space-y-2.5 text-xs text-slate-700">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Color Finish</span>
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full border border-slate-300" style={{ backgroundColor: model.colorHex }}></span>
                    {model.colorName}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Purification Tech</span>
                  <span className="font-bold text-blue-700 text-right max-w-[200px]">
                    {model.technology}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Storage Capacity</span>
                  <span className="font-bold text-slate-900">{model.capacity}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Warranty</span>
                  <span className="font-bold text-emerald-600">{model.warranty}</span>
                </div>
              </div>

              {/* Purification Features */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 mb-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>Included Purification Stages:</span>
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {model.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Direct Booking Call-To-Actions */}
            <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5">
              <a
                id="zoom-modal-order-whatsapp-btn"
                href={getWhatsAppMessage()}
                target="_blank"
                rel="noreferrer"
                className="block"
              >
                <Button 
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-2 text-sm py-3 shadow-lg shadow-emerald-600/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book on WhatsApp @ ₹{model.price.toLocaleString('en-IN')}
                </Button>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a 
                  id="zoom-modal-call-expert-btn"
                  href={`tel:${CONTACT_INFO.phone}`} 
                  className="block"
                >
                  <Button
                    variant="outline"
                    className="w-full border-blue-600 text-blue-700 hover:bg-blue-50 font-bold gap-1.5 text-xs py-2.5 bg-white"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    Call Expert
                  </Button>
                </a>

                <button
                  id="zoom-modal-close-secondary-btn"
                  onClick={onClose}
                  className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer"
                >
                  Back to Catalog
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
