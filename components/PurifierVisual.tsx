import React from 'react';
import { Droplets, Shield, ZoomIn, Activity } from 'lucide-react';
import { ROModelItem } from '../constants';

interface PurifierVisualProps {
  model: ROModelItem;
  onZoomClick?: (model: ROModelItem) => void;
}

export const PurifierVisual: React.FC<PurifierVisualProps> = ({ model, onZoomClick }) => {
  const isWhite = model.colorName.toLowerCase().includes('white');
  const isPink = model.colorName.toLowerCase().includes('pink');
  const isGrey = model.colorName.toLowerCase().includes('grey');
  const isUTC = model.id === 'aqua-c3';
  const isCurvv = model.id.startsWith('curvv');
  const isAroma = model.id.startsWith('aroma');
  const isSwift = model.id.startsWith('swift');
  const isOmega = model.id.startsWith('omega');
  const isAStar = model.id === 'a-star';
  const isSage = model.id.startsWith('sage');
  const isGlanza = model.id === 'glanza';
  const isEra = model.id.startsWith('era');
  const isInnovica = model.id === 'innovica';
  const isGenius = model.id === 'genius';

  const [currentSrc, setCurrentSrc] = React.useState<string>(model.image || '');
  const [hasError, setHasError] = React.useState<boolean>(false);

  React.useEffect(() => {
    setCurrentSrc(model.image || '');
    setHasError(false);
  }, [model.image, model.id]);

  const handleImageError = () => {
    if (currentSrc === model.image && model.fallbackImage && model.fallbackImage !== model.image) {
      // Try local fallback
      setCurrentSrc(model.fallbackImage);
    } else if (currentSrc.startsWith('/images/') && model.image && !model.image.startsWith('/images/')) {
      // Try CDN
      setCurrentSrc(model.image);
    } else {
      setHasError(true);
    }
  };

  const handleClick = () => {
    if (onZoomClick) {
      onZoomClick(model);
    }
  };

  // If image exists and hasn't failed all sources
  if (currentSrc && !hasError) {
    return (
      <div 
        onClick={handleClick}
        className="w-full h-64 relative rounded-xl overflow-hidden flex items-center justify-center p-3 bg-gradient-to-b from-slate-100/90 via-white to-blue-50/60 border border-slate-200/80 shadow-xs group cursor-zoom-in transition-all duration-300 hover:border-blue-300 hover:shadow-md"
        title="Click to Zoom & Pop-Out 3D View"
      >
        <div className="absolute inset-0 bg-radial from-blue-500/5 via-transparent to-transparent opacity-80 pointer-events-none"></div>
        
        <img 
          src={currentSrc} 
          alt={`${model.name} - ${model.colorName}`}
          onError={handleImageError}
          className="w-full h-full object-contain drop-shadow-md transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-xl rounded-lg"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Interactive Hover Zoom Overlay Pill */}
        <div className="absolute top-2 right-2 bg-slate-900/80 hover:bg-blue-600 text-white backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold border border-white/20 flex items-center gap-1 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 z-20">
          <ZoomIn className="w-3.5 h-3.5 text-blue-300" />
          <span>Click to Zoom</span>
        </div>

        <div className="absolute bottom-2 left-3 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-amber-800 font-bold border border-amber-300/80 flex items-center gap-1 shadow-xs z-10">
          <Shield className="w-3 h-3 text-amber-600" />
          1 Year Warranty
        </div>
        <div className="absolute bottom-2 right-3 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-blue-800 font-bold border border-blue-200 flex items-center gap-1 shadow-xs z-10">
          <Droplets className="w-3 h-3 text-blue-600" />
          {model.capacity}
        </div>
      </div>
    );
  }

  // High-fidelity custom engineered vector graphic representation for each model family
  return (
    <div 
      onClick={handleClick}
      className="w-full h-56 relative rounded-xl overflow-hidden flex items-center justify-center p-3 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border border-slate-700/50 shadow-inner group cursor-zoom-in"
      title="Click to Zoom & Pop-Out 3D View"
    >
      
      {/* Dynamic Ambient Background Glow */}
      <div 
        className="absolute inset-0 opacity-30 blur-2xl pointer-events-none transition-opacity duration-300 group-hover:opacity-45"
        style={{
          background: isPink ? 'radial-gradient(circle, #f472b6 0%, transparent 70%)' :
                      isWhite ? 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' :
                      isUTC ? 'radial-gradient(circle, #818cf8 0%, transparent 70%)' :
                      isCurvv ? 'radial-gradient(circle, #34d399 0%, transparent 70%)' :
                      'radial-gradient(circle, #fbbf24 0%, transparent 70%)'
        }}
      />

      {/* Grid Pattern Overlay for Commercial Precision Look */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0a_1px,transparent_1px)] bg-[size:12px_12px] pointer-events-none opacity-40"></div>

      {/* ============================================================ */}
      {/* 1. UTC UNDER-COUNTER SYSTEM (Aqua C3) */}
      {/* ============================================================ */}
      {isUTC ? (
        <div className="relative z-10 flex items-end justify-center gap-3 transition-transform duration-300 group-hover:scale-105">
          {/* Main UTC Engine Box */}
          <div className="w-24 h-36 bg-gradient-to-b from-slate-800 to-slate-950 rounded-xl border-2 border-indigo-500/60 p-2 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-black text-indigo-400">AQUA C3</span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
              </div>
            </div>
            <div className="my-1 bg-black/60 rounded p-1 text-center border border-indigo-500/30">
              <div className="text-[7px] text-cyan-300 font-mono font-bold">RO+UV+ALKALINE</div>
              <div className="text-[6px] text-slate-400">HYDRO UNIT</div>
            </div>
            {/* Filter Ribs */}
            <div className="space-y-1 my-1">
              <div className="h-2 rounded bg-indigo-950/80 border border-indigo-600/40"></div>
              <div className="h-2 rounded bg-cyan-950/80 border border-cyan-600/40"></div>
              <div className="h-2 rounded bg-amber-950/80 border border-amber-600/40"></div>
            </div>
            <div className="text-[7px] text-center font-bold text-slate-400 bg-slate-900/90 py-0.5 rounded">
              UTC Concealed
            </div>
          </div>

          {/* External Pressurized Tank */}
          <div className="w-16 h-28 bg-gradient-to-b from-slate-200 via-white to-slate-300 rounded-2xl border border-slate-400 shadow-xl flex flex-col items-center justify-between p-1.5 relative">
            <div className="w-3 h-2 bg-slate-500 rounded-t-xs -mt-2"></div>
            <div className="text-[7px] font-bold text-slate-800 text-center">
              10L Pressure Tank
            </div>
            <div className="w-full h-10 bg-cyan-100 rounded-lg flex items-center justify-center border border-cyan-300">
              <Droplets className="w-4 h-4 text-cyan-600 animate-bounce" />
            </div>
            <div className="text-[6px] font-mono text-slate-600">STEEL FAUCET</div>
          </div>
        </div>
      ) : (
        /* ============================================================ */
        /* 2. WALL-MOUNT CABINET SYSTEM (Aroma, Swift, Curvv, Sage, etc.) */
        /* ============================================================ */
        <div 
          className="relative z-10 w-40 h-48 rounded-2xl shadow-2xl flex flex-col justify-between p-2.5 border-2 transition-transform duration-300 group-hover:scale-105 overflow-hidden"
          style={{
            background: isPink ? 'linear-gradient(180deg, #fbcfe8 0%, #f472b6 40%, #db2777 100%)' :
                        isWhite ? 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 50%, #e2e8f0 100%)' :
                        isGrey ? 'linear-gradient(180deg, #64748b 0%, #475569 50%, #334155 100%)' :
                        'linear-gradient(180deg, #1e293b 0%, #0f172a 60%, #020617 100%)',
            borderColor: isPink ? '#f472b6' :
                         isWhite ? '#94a3b8' :
                         isGrey ? '#94a3b8' :
                         (isAroma || isGenius || isInnovica || isGlanza) ? '#f59e0b' : '#38bdf8'
          }}
        >
          {/* Top Brand & Status Section */}
          <div className="w-full flex items-center justify-between px-1 pb-1 border-b border-black/10">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span className={`text-[9px] font-black tracking-widest uppercase ${isWhite || isPink ? 'text-slate-900' : 'text-amber-400'}`}>
                {isCurvv ? 'CURVV' : isSage ? 'AQUAX' : isEra ? 'ERA' : isInnovica ? 'INNOVICA' : isGenius ? 'GENIUS' : isGlanza ? 'GLANZA' : isOmega ? 'OMEGA' : isAStar ? 'A-STAR' : isSwift ? 'SWIFT' : 'AROMA'}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[7px] font-bold px-1.5 py-0.2 rounded bg-black/40 text-cyan-300 border border-white/10">
                {model.badge?.split(' ')[1] || 'RO+UV'}
              </span>
            </div>
          </div>

          {/* Upper Chamber: Smart LED or Transparent Window */}
          {(isSwift || isOmega || isAStar) ? (
            /* Transparent Upper Chamber with Visible Filter Cartridges */
            <div className="w-full h-14 rounded-lg bg-black/50 backdrop-blur-md border border-cyan-400/40 p-1.5 flex items-center justify-around relative overflow-hidden">
              <div className="w-5 h-10 rounded-sm bg-gradient-to-b from-blue-400 to-blue-600 shadow-inner flex items-center justify-center">
                <span className="text-[5px] font-bold text-white -rotate-90">SEDIMENT</span>
              </div>
              <div className="w-5 h-10 rounded-sm bg-gradient-to-b from-amber-600 to-amber-800 shadow-inner flex items-center justify-center">
                <span className="text-[5px] font-bold text-white -rotate-90">COPPER</span>
              </div>
              <div className="w-5 h-10 rounded-sm bg-gradient-to-b from-purple-400 to-purple-600 shadow-inner flex items-center justify-center">
                <span className="text-[5px] font-bold text-white -rotate-90">ALKALINE</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 text-[6px] text-center bg-cyan-900/90 text-cyan-200 font-mono">
                TRANSPARENT CHAMBER
              </div>
            </div>
          ) : isEra ? (
            /* Aqua Era Fluted Architectural Acrylic Panel */
            <div className="w-full h-14 rounded-lg bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 border border-slate-400/40 p-1.5 flex flex-col justify-center items-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-30 bg-[repeating-linear-gradient(90deg,#fff,#fff_2px,transparent_2px,transparent_6px)]"></div>
              <span className="text-[8px] font-extrabold text-white z-10 tracking-widest">AQUA ERA ELITE</span>
              <span className="text-[6px] font-mono text-cyan-300 z-10">FLUTED ACRYLIC FINISH</span>
            </div>
          ) : (
            /* Smart LED Display Panel (Aroma, Sage, Curvv, Innovica, Glanza, Genius) */
            <div className="w-full h-14 rounded-lg bg-black/80 backdrop-blur-md border border-amber-500/40 p-1.5 flex flex-col justify-between relative shadow-inner">
              <div className="flex items-center justify-between text-[7px] text-slate-300 font-mono">
                <span className="text-cyan-400 flex items-center gap-0.5">
                  <Activity className="w-2 h-2 text-cyan-400 animate-pulse" /> TDS OK
                </span>
                <span className="text-emerald-400 font-bold">100% PURE</span>
              </div>
              
              {/* Digital LED Lights Bar */}
              <div className="flex items-center justify-center gap-3 py-0.5">
                <div className="flex flex-col items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]"></span>
                  <span className="text-[5px] text-slate-400 mt-0.5">Power</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#38bdf8] animate-pulse"></span>
                  <span className="text-[5px] text-slate-400 mt-0.5">Purify</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_#fbbf24]"></span>
                  <span className="text-[5px] text-slate-400 mt-0.5">Full</span>
                </div>
              </div>

              <div className="text-[6px] text-center text-amber-300/90 font-bold truncate">
                ZINC + COPPER + ALKALINE
              </div>
            </div>
          )}

          {/* Lower Chamber: Water Reservoir Tank */}
          <div className="w-full h-16 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex flex-col justify-end p-1.5 relative overflow-hidden shadow-inner">
            {/* Water animation ripple */}
            <div className="absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-cyan-600/30 to-blue-500/20 backdrop-blur-2xs border-t border-cyan-400/40"></div>
            
            {/* Tank Level Gauge */}
            <div className="relative z-10 flex items-center justify-between text-[7px] text-cyan-200">
              <span className="flex items-center gap-0.5 font-bold">
                <Droplets className="w-2.5 h-2.5 text-cyan-400" />
                {model.capacity}
              </span>
              <span className="bg-cyan-900/80 px-1 py-0.2 rounded font-mono text-[6px] text-cyan-300">
                FOOD GRADE TANK
              </span>
            </div>
          </div>

          {/* Bottom Base & Chrome Dispenser Tap */}
          <div className="w-full flex items-center justify-between px-1 pt-1">
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full border border-white/40 shadow-xs" style={{ backgroundColor: model.colorHex }}></span>
              <span className={`text-[8px] font-bold truncate max-w-[80px] ${isWhite || isPink ? 'text-slate-800' : 'text-slate-200'}`}>
                {model.colorName.split('/')[0]}
              </span>
            </div>

            {/* Tap representation */}
            {isGenius || isInnovica ? (
              /* Push-Lever Dispenser */
              <div className="flex items-center gap-0.5 bg-gradient-to-r from-amber-500 to-amber-700 px-1.5 py-0.5 rounded text-[6px] font-bold text-white shadow-md">
                <span>PUSH TAP</span>
              </div>
            ) : (
              /* Chrome Designer Faucet */
              <div className="w-3.5 h-4 bg-gradient-to-b from-slate-100 via-slate-300 to-slate-400 rounded-sm shadow-md border border-white flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating 1-Year Warranty & Delivery Badges */}
      <div className="absolute bottom-2 left-3 bg-black/75 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-amber-300 font-semibold border border-amber-500/30 flex items-center gap-1 z-20">
        <Shield className="w-3 h-3 text-amber-400" />
        1 Year Warranty
      </div>

      <div className="absolute bottom-2 right-3 bg-black/75 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-cyan-300 font-semibold border border-cyan-500/30 flex items-center gap-1 z-20">
        <Droplets className="w-3 h-3 text-cyan-400" />
        {model.capacity}
      </div>

    </div>
  );
};
