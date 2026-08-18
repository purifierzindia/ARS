import React, { useState, useMemo } from 'react';
import { 
  Check, 
  MessageCircle, 
  Phone, 
  Sparkles, 
  Filter, 
  Zap, 
  Info, 
  Search, 
  ArrowUpDown, 
  CheckCircle2, 
  Layers, 
  Award,
  ZoomIn
} from 'lucide-react';
import { RO_MODELS, CONTACT_INFO, ROModelItem } from '../constants';
import { Button } from './Button';
import { PurifierVisual } from './PurifierVisual';
import { ModelZoomModal } from './ModelZoomModal';

export const ROModels: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');
  const [selectedModelForSpecs, setSelectedModelForSpecs] = useState<ROModelItem | null>(null);
  const [selectedModelForZoom, setSelectedModelForZoom] = useState<ROModelItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Models (16)' },
    { id: 'popular', label: '🔥 Best Sellers' },
    { id: 'luxury', label: '👑 Luxury & Smart LED' },
    { id: 'black', label: '🖤 Black Series' },
    { id: 'white', label: '🤍 White Series' },
    { id: 'budget', label: '💰 Under ₹6,000' }
  ];

  const filteredAndSortedModels = useMemo(() => {
    let result = [...RO_MODELS];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        m => m.name.toLowerCase().includes(q) || 
             m.colorName.toLowerCase().includes(q) || 
             m.tagline.toLowerCase().includes(q) ||
             m.technology.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (activeCategory === 'popular') {
      result = result.filter(m => m.popular);
    } else if (activeCategory === 'luxury') {
      result = result.filter(m => m.category === 'luxury');
    } else if (activeCategory === 'black') {
      result = result.filter(m => m.colorName.toLowerCase().includes('black') || m.colorName.toLowerCase().includes('obsidian'));
    } else if (activeCategory === 'white') {
      result = result.filter(m => m.colorName.toLowerCase().includes('white') || m.colorName.toLowerCase().includes('grey') || m.colorName.toLowerCase().includes('pink'));
    } else if (activeCategory === 'budget') {
      result = result.filter(m => m.price < 6000);
    }

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchQuery, activeCategory, sortBy]);

  const getWhatsAppMessage = (model: ROModelItem) => {
    const text = `Hi Flowlife / Aquafresh RO Shop, I want to book *${model.name} (${model.colorName})* for *₹${model.price}*. Please confirm delivery time and free installation in Delhi NCR.`;
    return `${CONTACT_INFO.whatsappLink}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="models" className="py-20 bg-gradient-to-b from-slate-50 via-sky-50/30 to-white text-slate-900 relative overflow-hidden border-t border-slate-100">
      
      {/* Background Subtle Gradient Accents */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-100/90 border border-blue-200 text-blue-700 rounded-full text-xs md:text-sm font-bold mb-4 shadow-xs">
            <Sparkles className="w-4 h-4 text-blue-600" />
            16 Latest 2026 RO Models Available at Factory Wholesale Prices
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Our RO Models & Price List
          </h2>
          <p className="mt-3 text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
            Every model includes <span className="text-blue-700 font-bold">RO + UV + TDS + Zinc Copper Alkaline</span> multi-stage purification, 8-15L food grade tank, 1 Year Complete Warranty, Free Delivery in Delhi NCR & Doorstep Installation.
          </p>
        </div>

        {/* Search, Filter & Sort Controls Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 mb-8 space-y-4 shadow-md">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search models (e.g. Aroma, Swift, Sage, Curvv, Innovica, Aqua C3...)"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-800 bg-slate-200 px-1.5 py-0.5 rounded cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <ArrowUpDown className="w-4 h-4 text-slate-500" />
              <span className="text-xs text-slate-600 font-semibold">Sort:</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-blue-500 cursor-pointer"
              >
                <option value="featured">Featured / Best Sellers</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Filter Categories Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pt-1 border-t border-slate-100">
            <span className="text-xs text-slate-500 flex items-center gap-1 shrink-0 mr-1 font-semibold">
              <Filter className="w-3.5 h-3.5" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6 text-xs text-slate-500 font-medium">
          <span>Showing <strong className="text-slate-900 font-bold">{filteredAndSortedModels.length}</strong> of 16 Models</span>
          <span>Doorstep Installation in Delhi, Noida, Gurgaon, Ghaziabad & Faridabad</span>
        </div>

        {/* Models Grid */}
        {filteredAndSortedModels.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm">
            <p className="text-lg text-slate-700 font-semibold">No RO models match your search.</p>
            <p className="text-sm text-slate-500 mt-1">Try clearing the search or switching filter categories.</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedModels.map((model) => {
              const discount = Math.round(((model.originalPrice - model.price) / model.originalPrice) * 100);
              return (
                <div
                  key={model.id}
                  className={`group bg-white rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 ${
                    model.popular 
                      ? 'border-blue-400 ring-2 ring-blue-500/20 shadow-md relative' 
                      : 'border-slate-200 hover:border-blue-300 shadow-sm'
                  }`}
                >
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 z-20 flex flex-col gap-1">
                    {model.badge && (
                      <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-md">
                        {model.badge}
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3 z-20">
                    <span className="bg-red-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-md">
                      {discount}% OFF
                    </span>
                  </div>

                  <div>
                    {/* Visual Graphic & Purifier Rendering */}
                    <div className="p-3 bg-slate-50/70 border-b border-slate-100">
                      <PurifierVisual model={model} onZoomClick={setSelectedModelForZoom} />
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      {/* Color Tag & Tank Spec */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
                          <span className="w-2.5 h-2.5 rounded-full border border-slate-300" style={{ backgroundColor: model.colorHex }}></span>
                          {model.colorName}
                        </span>
                        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200/80">
                          {model.capacity}
                        </span>
                      </div>

                      {/* Model Name */}
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                        {model.name}
                      </h3>
                      
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 min-h-[32px]">
                        {model.tagline}
                      </p>

                      {/* Tech Spec Pill */}
                      <div className="bg-blue-50/70 border border-blue-100/90 rounded-lg p-2.5 my-3.5">
                        <div className="flex items-center gap-1 text-[11px] font-bold text-blue-900">
                          <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>RO + UV + TDS Controller</span>
                        </div>
                        <p className="text-[11px] text-blue-700 font-medium mt-0.5">
                          Active Zinc, Copper & Alkaline Mineralizer
                        </p>
                      </div>

                      {/* Key Features bullet list */}
                      <div className="space-y-1.5 mb-4">
                        {model.features.slice(0, 3).map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Price & Action Section */}
                  <div className="p-5 pt-0 bg-slate-50/70 border-t border-slate-100 mt-2">
                    <div className="flex items-baseline justify-between pt-3 pb-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-black text-slate-900">
                            ₹{model.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-slate-400 line-through">
                            ₹{model.originalPrice.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <span className="text-[10px] text-emerald-600 font-semibold block">
                          Inclusive of all taxes & delivery
                        </span>
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded">
                        Save ₹{(model.originalPrice - model.price).toLocaleString('en-IN')}
                      </span>
                    </div>

                    {/* Dual Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <a 
                        href={getWhatsAppMessage(model)} 
                        target="_blank" 
                        rel="noreferrer"
                        className="w-full"
                      >
                        <Button
                          size="sm"
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1 text-xs py-2 px-2 shadow-md"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </Button>
                      </a>
                      
                      <a 
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="w-full"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-slate-300 hover:bg-slate-100 text-slate-700 font-bold gap-1 text-xs py-2 px-2 bg-white"
                        >
                          <Phone className="w-3.5 h-3.5 text-blue-600" />
                          Call to Book
                        </Button>
                      </a>
                    </div>

                    {/* Quick Specs & Zoom Triggers */}
                    <div className="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-slate-100 text-[11px]">
                      <button
                        onClick={() => setSelectedModelForZoom(model)}
                        className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 cursor-pointer transition-colors"
                        title="Click to Zoom & Inspect in 3D"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        Zoom & 3D View
                      </button>

                      <button
                        onClick={() => setSelectedModelForSpecs(model)}
                        className="text-slate-500 hover:text-slate-800 font-medium flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Info className="w-3 h-3" />
                        Full Specs
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Free Service Guarantee Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-2xl p-6 md:p-8 border border-blue-400/30 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-white/30 backdrop-blur-xs">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              100% FLOWLIFE RO Quality Guarantee
            </div>
            <h3 className="text-xl md:text-2xl font-bold">
              Can't Decide Which Model Fits Your Home Water TDS?
            </h3>
            <p className="text-xs md:text-sm text-blue-100 max-w-2xl">
              Call our senior water purification engineer for a <span className="text-yellow-300 font-bold">FREE TDS test recommendation</span>. We will guide you to the perfect model for your family size and budget.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a href={`tel:${CONTACT_INFO.phone}`}>
              <Button className="bg-white text-slate-900 hover:bg-blue-50 font-bold gap-2 px-5 text-xs md:text-sm shadow-md">
                <Phone className="w-4 h-4 text-blue-600" />
                Call: {CONTACT_INFO.phoneDisplay}
              </Button>
            </a>
            <a 
              href={`${CONTACT_INFO.whatsappLink}?text=${encodeURIComponent("Hi Flowlife RO, please recommend the best RO model among your 16 options for my home.")}`}
              target="_blank" 
              rel="noreferrer"
            >
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-2 px-5 text-xs md:text-sm shadow-md">
                <MessageCircle className="w-4 h-4" />
                Ask on WhatsApp
              </Button>
            </a>
          </div>
        </div>

      </div>

      {/* Model Specifications Detailed Modal */}
      {selectedModelForSpecs && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-slate-900">
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" /> Technical Specifications
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">
                  {selectedModelForSpecs.name}
                </h3>
                <p className="text-xs text-slate-500">
                  Color: <strong className="text-slate-800">{selectedModelForSpecs.colorName}</strong>
                </p>
              </div>
              <button
                onClick={() => setSelectedModelForSpecs(null)}
                className="text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 w-8 h-8 rounded-full flex items-center justify-center text-base font-bold transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Model Image Preview in Modal */}
            {selectedModelForSpecs.image && (
              <div className="w-full h-48 bg-slate-50 rounded-xl mb-4 p-2 flex items-center justify-center border border-slate-200 shadow-inner">
                <img 
                  src={selectedModelForSpecs.image} 
                  onError={(e) => {
                    if (selectedModelForSpecs.fallbackImage && e.currentTarget.src !== selectedModelForSpecs.fallbackImage) {
                      e.currentTarget.src = selectedModelForSpecs.fallbackImage;
                    }
                  }}
                  alt={selectedModelForSpecs.name}
                  className="max-h-full max-w-full object-contain drop-shadow-md"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <div className="space-y-2.5 text-xs md:text-sm text-slate-700 mb-6 max-h-[50vh] overflow-y-auto pr-1">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Discounted Offer Price</span>
                <span className="font-bold text-emerald-600 text-base">₹{selectedModelForSpecs.price.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Standard MRP</span>
                <span className="line-through text-slate-400">₹{selectedModelForSpecs.originalPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Purification Technology</span>
                <span className="font-semibold text-right text-xs max-w-[240px] text-blue-700">
                  {selectedModelForSpecs.technology}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Storage Tank Capacity</span>
                <span className="font-bold text-slate-900">{selectedModelForSpecs.capacity}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Warranty Coverage</span>
                <span className="font-bold text-emerald-600">{selectedModelForSpecs.warranty}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Delivery & Installation</span>
                <span className="font-bold text-emerald-600">Free in Delhi NCR</span>
              </div>
              <div className="py-2">
                <span className="text-slate-600 font-semibold block mb-2">Key Included Features:</span>
                <ul className="space-y-2">
                  {selectedModelForSpecs.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-2">
              <a 
                href={getWhatsAppMessage(selectedModelForSpecs)}
                target="_blank"
                rel="noreferrer"
                className="flex-1"
              >
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-2 text-xs shadow-md">
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp (₹{selectedModelForSpecs.price})
                </Button>
              </a>
              <button
                onClick={() => setSelectedModelForSpecs(null)}
                className="px-4 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-lg font-semibold border border-slate-300 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Model High-Resolution Zoom & 3D Pop-Out Lightbox Modal */}
      {selectedModelForZoom && (
        <ModelZoomModal
          model={selectedModelForZoom}
          onClose={() => setSelectedModelForZoom(null)}
          onSelectModel={(m) => setSelectedModelForZoom(m)}
        />
      )}

    </section>
  );
};
