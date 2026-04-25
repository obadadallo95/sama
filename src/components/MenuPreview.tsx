import type { FC } from 'react';
import { useState, useRef } from 'react';
import { useMenuStore, ALLERGENS, DIETARY_OPTIONS } from '../store/menuStore';
import type { Category, MenuItem, BrandInfo, GalleryImage } from '../store/menuStore';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Camera, Share2, Phone, Globe, MessageCircle, Music, MapPin, Move, Maximize2, Image as ImageIcon
} from 'lucide-react';

/* ─────────────── template tokens ─────────────── */

type TemplateId = 'heritage' | 'modern' | 'rustic';

interface TemplateTokens {
  primary: string;       // category title + price colour
  accent: string;        // ornament / border colour
  bg: string;            // page background
  headerBg: string;      // header strip background
  titleColor: string;    // item name colour
  descColor: string;     // description text
  borderStyle: string;   // outer border CSS
  fontStyle: 'uppercase' | 'normal';
  ornamentColor: string;
  // Unique template features
  cornerStyle: 'ornate' | 'square' | 'rounded';
  headerLayout: 'centered' | 'split' | 'banner';
  categoryStyle: 'boxed' | 'underlined' | 'banner';
  priceStyle: 'badge' | 'plain' | 'box';
  hasDividers: boolean;
  itemSpacing: 'compact' | 'normal' | 'spacious';
}

const TEMPLATES: Record<TemplateId, TemplateTokens> = {
  heritage: {
    // Royal/Traditional: Gold on Cream with ornate details
    primary: '#81000a',
    accent: '#c5a059',
    bg: '#fffdf7',
    headerBg: 'transparent',
    titleColor: '#1a1a1a',
    descColor: '#555',
    borderStyle: '3pt double #c5a059',
    fontStyle: 'uppercase',
    ornamentColor: '#c5a059',
    cornerStyle: 'ornate',
    headerLayout: 'centered',
    categoryStyle: 'boxed',
    priceStyle: 'badge',
    hasDividers: true,
    itemSpacing: 'normal',
  },
  modern: {
    // Bold/Geometric: Black on White with strong lines
    primary: '#0a0a0a',
    accent: '#333',
    bg: '#ffffff',
    headerBg: '#0a0a0a',
    titleColor: '#0a0a0a',
    descColor: '#666',
    borderStyle: 'none',
    fontStyle: 'uppercase',
    ornamentColor: '#ddd',
    cornerStyle: 'square',
    headerLayout: 'banner',
    categoryStyle: 'underlined',
    priceStyle: 'plain',
    hasDividers: false,
    itemSpacing: 'spacious',
  },
  rustic: {
    // Warm/Organic: Brown tones with soft rounded feel
    primary: '#5d3a1a',
    accent: '#8b5a2b',
    bg: '#fdf8f0',
    headerBg: '#f4e8d8',
    titleColor: '#4a3728',
    descColor: '#7a5c3e',
    borderStyle: '1.5pt solid #d4b896',
    fontStyle: 'normal',
    ornamentColor: '#c4a77d',
    cornerStyle: 'rounded',
    headerLayout: 'split',
    categoryStyle: 'banner',
    priceStyle: 'box',
    hasDividers: true,
    itemSpacing: 'compact',
  },
};

const getTokens = (id: string): TemplateTokens =>
  TEMPLATES[(id as TemplateId) ?? 'heritage'] ?? TEMPLATES.heritage;

/* ─────────────── helpers ─────────────── */

const formatPrice = (price: string) => price.replace(/[€\s]/g, '').trim();

/* ─────────────── decorative elements ─────────────── */

const DiamondOrnament: FC<{ color: string; size?: number }> = ({ color, size = 8 }) => (
  <div className="flex items-center gap-1 opacity-60">
    <div className="rotate-45" style={{ width: size, height: size, backgroundColor: color }} />
    <div className="rotate-45" style={{ width: size * 0.7, height: size * 0.7, backgroundColor: color }} />
  </div>
);

/* ─────────────── single item row ─────────────── */

const ItemRow: FC<{ item: MenuItem; brand: BrandInfo; tk: TemplateTokens; index: number }> = ({
  item, brand, tk, index
}) => {
  const p = formatPrice(item.price);
  
  // Price styles per template
  const priceStyles = {
    badge: 'px-2 py-0.5 rounded-full text-white text-[9pt] font-black',
    plain: 'text-[11pt] font-black border-b-2',
    box: 'px-2 py-1 bg-white/50 border text-[9pt] font-bold rounded-sm',
  };
  
  const spacingClass = tk.itemSpacing === 'compact' ? 'py-0.5' : tk.itemSpacing === 'spacious' ? 'py-2' : 'py-1';
  const dividerClass = tk.hasDividers ? 'border-b border-dotted border-primary/15 last:border-0' : '';
  
  // Get allergens & dietary labels
  const getAllergenLabel = (id: string) => ALLERGENS.find(a => a.id === id);
  const getDietaryLabel = (id: string) => DIETARY_OPTIONS.find(d => d.id === id);
  
  return (
    <div dir="ltr" className={`flex items-start gap-3 leading-tight ${spacingClass} ${dividerClass}`}>
      {/* Arabic — FAR LEFT */}
      <div className="flex-1 min-w-0" dir="rtl">
        <span className="font-bold text-[9.5pt] block text-left" style={{ color: tk.titleColor, fontFamily: brand.fontAr }}>
          {item.nameAr}
        </span>
        {item.descriptionAr && (
          <div className="text-[7pt] leading-tight opacity-70 text-left mt-0.5" style={{ color: tk.descColor, fontFamily: brand.fontAr }}>
            {item.descriptionAr}
          </div>
        )}
        {/* Allergens & Dietary Icons - Arabic Side */}
        <div className="flex items-center gap-1 mt-1 flex-wrap justify-start" dir="ltr">
          {/* Dietary Icons */}
          {item.dietary?.map((d) => {
            const opt = getDietaryLabel(d);
            if (!opt) return null;
            return (
              <span key={d} title={opt.labelDe} className="text-[8pt]">
                {opt.icon}
              </span>
            );
          })}
          {/* Allergen Icons */}
          {item.allergens?.map((a) => {
            const alg = getAllergenLabel(a);
            if (!alg) return null;
            return (
              <span key={a} title={alg.labelDe} className="text-[8pt] opacity-70">
                {alg.icon}
              </span>
            );
          })}
        </div>
      </div>

      {/* Price + Number + Size Options — CENTER */}
      <div className="flex-shrink-0 flex flex-col items-center justify-center self-center min-w-[28mm] gap-1">
        {/* Size Options (if any) */}
        {item.sizeOptions && item.sizeOptions.length > 0 && (
          <div className="flex flex-col gap-0.5 items-center">
            {item.sizeOptions.map((size) => (
              <div key={size.id} className="flex items-center gap-1 text-[7pt] opacity-80">
                <span style={{ fontFamily: brand.fontAr }}>{size.labelAr}</span>
                <span>/</span>
                <span style={{ fontFamily: brand.fontDe }}>{size.labelDe}</span>
                <span className="font-bold" style={{ color: tk.primary }}>
                  {formatPrice(size.price)}
                </span>
              </div>
            ))}
          </div>
        )}
        
        {/* Main Price with template-specific style */}
        <span 
          className={`whitespace-nowrap ${priceStyles[tk.priceStyle]}`}
          style={{ 
            color: tk.priceStyle === 'badge' ? tk.bg : tk.primary, 
            backgroundColor: tk.priceStyle === 'badge' ? tk.primary : 'transparent',
            borderColor: tk.accent,
            fontFamily: brand.fontDe 
          }}
        >
          {p}
        </span>
        
        {/* Automatic Number Badge */}
        <div 
          className="flex items-center justify-center w-5 h-5 rounded-full text-[7pt] font-black shadow-sm"
          style={{ backgroundColor: tk.primary, color: tk.bg }}
        >
          {index}
        </div>
      </div>

      {/* German — FAR RIGHT */}
      <div className="flex-1 min-w-0 text-right">
        <span className={`font-bold text-[9.5pt] block ${tk.fontStyle === 'uppercase' ? 'uppercase' : ''}`} style={{ color: tk.titleColor, fontFamily: brand.fontDe }}>
          {item.nameDe}
        </span>
        {item.descriptionDe && (
          <div className="text-[7pt] leading-tight opacity-70 mt-0.5" style={{ color: tk.descColor, fontFamily: brand.fontDe }}>
            {item.descriptionDe}
          </div>
        )}
        {/* Allergens & Dietary Icons - German Side */}
        <div className="flex items-center gap-1 mt-1 flex-wrap justify-end">
          {/* Allergen Labels (text) */}
          {item.allergens && item.allergens.length > 0 && (
            <span className="text-[6pt] opacity-50 uppercase tracking-wide">
              {item.allergens.map(a => getAllergenLabel(a)?.labelDe).filter(Boolean).join(', ')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

/* ─────────────── category block ─────────────── */

const CategoryBlock: FC<{ 
  category: Category; 
  brand: BrandInfo; 
  tk: TemplateTokens; 
  itemNumberMap?: Record<string, number>;
}> = (props) => {
  const { category, brand, tk } = props;
  const itemNumberMap = props.itemNumberMap || {};
  const visibleItems = category.items.filter(i => i.isVisible);
  const visibleSubcategories = (category.subcategories || []).filter(s => s.isVisible);
  
  if (visibleItems.length === 0 && visibleSubcategories.length === 0) return null;

  // Category header styles per template
  const renderCategoryHeader = () => {
    const titleDeStyle = tk.fontStyle === 'uppercase' ? 'uppercase' : '';
    
    if (tk.categoryStyle === 'boxed') {
      // Heritage: Ornate with diamonds
      return (
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex-1 h-[1.5pt]" style={{ background: `linear-gradient(to right, transparent, ${tk.accent})` }} />
          <div className="flex items-center gap-4">
            <DiamondOrnament color={tk.accent} size={10} />
            <div className="flex flex-col items-center px-4 py-2 border-2 rounded-sm" style={{ borderColor: tk.accent, background: tk.bg }}>
              <span className="text-[13pt] font-black tracking-tight leading-none" style={{ color: tk.primary, fontFamily: brand.fontAr }}>{category.titleAr}</span>
              <span className={`text-[9pt] font-bold tracking-[0.15em] leading-none opacity-60 ${titleDeStyle}`} style={{ color: tk.primary, fontFamily: brand.fontDe }}>{category.titleDe}</span>
            </div>
            <div className="rotate-180">
              <DiamondOrnament color={tk.accent} size={10} />
            </div>
          </div>
          <div className="flex-1 h-[1.5pt]" style={{ background: `linear-gradient(to left, transparent, ${tk.accent})` }} />
        </div>
      );
    }
    
    if (tk.categoryStyle === 'underlined') {
      // Modern: Clean underline
      return (
        <div className="mb-4 pb-2 border-b-4" style={{ borderColor: tk.primary }}>
          <div className="flex items-end justify-between">
            <span className={`text-[12pt] font-black tracking-tight ${titleDeStyle}`} style={{ color: tk.primary, fontFamily: brand.fontDe }}>{category.titleDe}</span>
            <span className="text-[14pt] font-black tracking-tight text-right" style={{ color: tk.primary, fontFamily: brand.fontAr }}>{category.titleAr}</span>
          </div>
        </div>
      );
    }
    
    // Rustic: Banner style
    return (
      <div className="mb-5">
        <div className="py-2 px-4 rounded-lg" style={{ backgroundColor: tk.headerBg }}>
          <div className="flex items-center justify-center gap-6">
            <span className={`text-[11pt] font-bold ${titleDeStyle}`} style={{ color: tk.primary, fontFamily: brand.fontDe }}>{category.titleDe}</span>
            <span className="text-[9pt] opacity-40">•</span>
            <span className="text-[13pt] font-black" style={{ color: tk.primary, fontFamily: brand.fontAr }}>{category.titleAr}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="mb-8 break-inside-avoid">
      {renderCategoryHeader()}

      <div className="space-y-4">
        {/* Directly attached items */}
        {visibleItems.length > 0 && (
          <div className="space-y-1">
            {visibleItems.map(item => (
              <ItemRow key={item.id} item={item} brand={brand} tk={tk}  index={itemNumberMap?.[item.id] || 0} />
            ))}
          </div>
        )}

        {/* Subcategories */}
        {visibleSubcategories.map(sub => {
          const subVisibleItems = sub.items.filter(i => i.isVisible);
          if (subVisibleItems.length === 0) return null;
          
          return (
            <div key={sub.id} className="space-y-3 mt-4 first:mt-0">
              <div className="flex items-center gap-3">
                <div className="flex-1 h-[0.5pt] bg-primary/20" />
                <div className="flex flex-col items-center">
                  <span className="text-[10pt] font-bold" style={{ color: tk.primary, fontFamily: brand.fontAr }}>{sub.titleAr}</span>
                  <span className="text-[8pt] font-bold opacity-60 uppercase" style={{ color: tk.primary, fontFamily: brand.fontDe }}>{sub.titleDe}</span>
                </div>
                <div className="flex-1 h-[0.5pt] bg-primary/20" />
              </div>
              <div className="space-y-1">
                {subVisibleItems.map(item => (
                  <ItemRow key={item.id} item={item} brand={brand} tk={tk}  index={itemNumberMap?.[item.id] || 0} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ─────────────── full page ─────────────── */

const MenuPage: FC<{
  pageNum: number;
  categories: Category[];
  brand: BrandInfo;
  tk: TemplateTokens;
  isCover?: boolean;
  itemNumberMap?: Record<string, number>;
  imageEditMode?: boolean;
  onImageUpdate?: (id: string, updates: Partial<GalleryImage>) => void;
  draggingImage?: string | null;
  setDraggingImage?: (id: string | null) => void;
  resizingImage?: string | null;
  setResizingImage?: (id: string | null) => void;
}> = ({ 
  pageNum, 
  categories = [], 
  brand, 
  tk, 
  itemNumberMap = {},
  imageEditMode = false,
  onImageUpdate,
  draggingImage,
  setDraggingImage,
  resizingImage,
  setResizingImage
}) => {
  const pageContainerRef = useRef<HTMLDivElement>(null);

  const handleImageMouseMove = (e: React.MouseEvent, image: GalleryImage) => {
    if (!pageContainerRef.current || !onImageUpdate) return;
    const rect = pageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    if (draggingImage === image.id) {
      const width = image.width ?? 25;
      onImageUpdate(image.id, {
        x: Math.max(0, Math.min(100 - width, x - width / 2)),
        y: Math.max(0, Math.min(90, y - 10)),
      });
    } else if (resizingImage === image.id) {
      const imgX = image.x ?? 5;
      const newWidth = Math.max(5, Math.min(100 - imgX, x - imgX));
      onImageUpdate(image.id, { width: newWidth });
    }
  };
  const cols: Category[][] = [[], [], []];
  (categories || []).forEach((cat, i) => cols[i % 3].push(cat));

  const printOptions = brand.printOptions ?? { pageSize: 'A4', printStyle: 'single', margins: 'normal', colorMode: 'color' };
  const pageSizes = { A4: { width: '210mm', height: '297mm' }, A3: { width: '420mm', height: '297mm' }, Letter: { width: '216mm', height: '279mm' } };
  const marginSizes = { narrow: '8mm', normal: '12mm', wide: '18mm' };
  
  const pageDims = pageSizes[printOptions.pageSize as keyof typeof pageSizes] || pageSizes.A4;
  const margin = marginSizes[printOptions.margins as keyof typeof marginSizes] || marginSizes.normal;

  return (
    <div
      ref={pageContainerRef}
      className={`print-page relative flex flex-col ${pageNum > 1 ? 'print:break-before-page' : ''} ${imageEditMode ? 'image-edit-mode' : ''}`}
      style={{
        width: pageDims.width,
        height: pageDims.height,
        padding: `${margin} ${margin}`,
        boxSizing: 'border-box',
        background: tk.bg,
        fontFamily: brand.fontDe,
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseMove={(e) => {
        if (draggingImage || resizingImage) {
          const img = brand.galleryImages?.find(i => i.id === draggingImage || i.id === resizingImage);
          if (img) handleImageMouseMove(e, img);
        }
      }}
      onMouseUp={() => {
        setDraggingImage?.(null);
        setResizingImage?.(null);
      }}
      onMouseLeave={() => {
        setDraggingImage?.(null);
        setResizingImage?.(null);
      }}
    >
      {/* Premium Borders */}
      <div style={{ position: 'absolute', inset: '6mm', border: tk.borderStyle, borderRadius: '2px', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', inset: '9mm', border: `0.5pt solid ${tk.accent}`, opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} />
      
      {/* Template-specific Corners */}
      {tk.cornerStyle === 'ornate' && (
        <>
          <div style={{ position: 'absolute', top: '4mm', left: '4mm', width: '20mm', height: '20mm', borderTop: `2pt solid ${tk.accent}`, borderLeft: `2pt solid ${tk.accent}`, zIndex: 2 }} />
          <div style={{ position: 'absolute', top: '4mm', right: '4mm', width: '20mm', height: '20mm', borderTop: `2pt solid ${tk.accent}`, borderRight: `2pt solid ${tk.accent}`, zIndex: 2 }} />
          <div style={{ position: 'absolute', bottom: '4mm', left: '4mm', width: '20mm', height: '20mm', borderBottom: `2pt solid ${tk.accent}`, borderLeft: `2pt solid ${tk.accent}`, zIndex: 2 }} />
          <div style={{ position: 'absolute', bottom: '4mm', right: '4mm', width: '20mm', height: '20mm', borderBottom: `2pt solid ${tk.accent}`, borderRight: `2pt solid ${tk.accent}`, zIndex: 2 }} />
        </>
      )}
      {tk.cornerStyle === 'rounded' && (
        <>
          <div style={{ position: 'absolute', top: '4mm', left: '4mm', width: '25mm', height: '25mm', borderRadius: '8mm', borderTop: `2pt solid ${tk.accent}`, borderLeft: `2pt solid ${tk.accent}`, zIndex: 2 }} />
          <div style={{ position: 'absolute', top: '4mm', right: '4mm', width: '25mm', height: '25mm', borderRadius: '8mm', borderTop: `2pt solid ${tk.accent}`, borderRight: `2pt solid ${tk.accent}`, zIndex: 2 }} />
          <div style={{ position: 'absolute', bottom: '4mm', left: '4mm', width: '25mm', height: '25mm', borderRadius: '8mm', borderBottom: `2pt solid ${tk.accent}`, borderLeft: `2pt solid ${tk.accent}`, zIndex: 2 }} />
          <div style={{ position: 'absolute', bottom: '4mm', right: '4mm', width: '25mm', height: '25mm', borderRadius: '8mm', borderBottom: `2pt solid ${tk.accent}`, borderRight: `2pt solid ${tk.accent}`, zIndex: 2 }} />
        </>
      )}

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Template-Specific Header */}
        {tk.headerLayout === 'centered' && (
          <header className="mb-8 flex flex-col items-center justify-center relative mx-auto max-w-[70%]">
            {/* Heritage: Centered elegant with prominent logo */}
            {/* Top decorative line */}
            <div className="w-full flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-[2pt]" style={{ background: `linear-gradient(to right, transparent, ${tk.accent}40, ${tk.accent})` }} />
              <div className="flex items-center gap-2">
                <DiamondOrnament color={tk.accent} size={8} />
                <DiamondOrnament color={tk.accent} size={6} />
              </div>
              <div className="w-16 h-[2pt]" style={{ background: `linear-gradient(to left, transparent, ${tk.accent}40, ${tk.accent})` }} />
            </div>

            {/* Logo - Center Stage */}
            <div className="mb-4 relative">
              {brand.logo ? (
                <div className="relative">
                  <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${tk.accent}30, transparent 70%)`, transform: 'scale(1.5)' }} />
                  <img src={brand.logo} className="h-20 max-w-[50mm] object-contain relative z-10 drop-shadow-lg" alt="Logo" />
                </div>
              ) : (
                <div className="relative">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center relative z-10" style={{ border: `4px double ${tk.accent}`, background: tk.bg, boxShadow: `0 4px 20px ${tk.accent}30` }}>
                    <span className="text-[20pt] font-black" style={{ color: tk.primary }}>{brand.name?.[0]}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Restaurant Name */}
            <div className="flex items-center gap-6 mb-2">
              <span className="text-[20pt] font-black tracking-tight" style={{ color: tk.primary, fontFamily: brand.fontAr }}>{brand.nameAr}</span>
              <div className="w-2 h-2 rotate-45" style={{ backgroundColor: tk.accent }} />
              <span className="text-[18pt] font-black tracking-tighter uppercase" style={{ color: tk.primary }}>{brand.name}</span>
            </div>

            {/* Taglines */}
            <div className="flex items-center gap-3 text-[9pt] font-bold tracking-[0.2em] uppercase" style={{ color: tk.accent }}>
              <span className="opacity-70">{brand.taglineDe}</span>
              <span className="opacity-40">✦</span>
              <span className="opacity-70">{brand.taglineAr}</span>
            </div>

            {/* Bottom decorative line */}
            <div className="w-full flex items-center justify-center gap-4 mt-4">
              <div className="w-12 h-[1.5pt]" style={{ background: `linear-gradient(to right, transparent, ${tk.accent})` }} />
              <div className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: tk.accent }} />
              <div className="w-12 h-[1.5pt]" style={{ background: `linear-gradient(to left, transparent, ${tk.accent})` }} />
            </div>
          </header>
        )}

        {tk.headerLayout === 'banner' && (
          <header className="mb-8 relative flex flex-col items-center">
            {/* Modern: Centered bold banner (not full width) */}
            <div className="py-5 px-10 mb-6 flex items-center justify-center gap-10" style={{ backgroundColor: tk.headerBg }}>
              {/* Left: Text Info */}
              <div className="flex flex-col gap-1 text-right">
                <span className="text-[16pt] font-black uppercase tracking-[0.15em] text-white">{brand.name}</span>
                <span className="text-[9pt] text-white/50 uppercase tracking-widest">{brand.taglineDe}</span>
              </div>
              
              {/* Center: Large Logo */}
              <div className="flex-shrink-0">
                {brand.logo ? (
                  <img src={brand.logo} className="h-16 object-contain drop-shadow-xl" alt="Logo" />
                ) : (
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/30">
                    <span className="text-[18pt] font-black text-white">{brand.name?.[0]}</span>
                  </div>
                )}
              </div>
              
              {/* Right: Arabic */}
              <div className="flex flex-col gap-1 text-left">
                <span className="text-[18pt] font-black tracking-tight text-white" style={{ fontFamily: brand.fontAr }}>{brand.nameAr}</span>
                <span className="text-[9pt] text-white/50" style={{ fontFamily: brand.fontAr }}>{brand.taglineAr}</span>
              </div>
            </div>
            
            {/* Subtle divider */}
            <div className="w-48 h-[3px] mb-6" style={{ backgroundColor: tk.primary }} />
          </header>
        )}

        {tk.headerLayout === 'split' && (
          <header className="mb-8 flex flex-col items-center">
            {/* Rustic: Centered layout with Arabic LEFT of logo, German RIGHT of logo */}
            <div className="flex items-center justify-center gap-8">
              {/* Left: Arabic */}
              <div className="flex flex-col gap-2 items-end text-right">
                <span className="text-[10pt] font-bold opacity-70" style={{ color: tk.accent, fontFamily: brand.fontAr }}>{brand.taglineAr}</span>
                <span className="text-[24pt] font-black tracking-tight leading-none" style={{ color: tk.primary, fontFamily: brand.fontAr }}>{brand.nameAr}</span>
                {/* Decorative organic line */}
                <div className="w-16 h-[2px] mt-2 rounded-full" style={{ background: `linear-gradient(to left, ${tk.accent}, transparent)` }} />
              </div>
              
              {/* Center: Logo with frame */}
              <div className="flex-shrink-0">
                {brand.logo ? (
                  <div className="p-3 rounded-xl" style={{ backgroundColor: tk.headerBg, border: `2px solid ${tk.accent}40` }}>
                    <img src={brand.logo} className="h-16 object-contain" alt="Logo" />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center border-2" style={{ backgroundColor: tk.headerBg, borderColor: `${tk.accent}60` }}>
                    <span className="text-[20pt] font-black" style={{ color: tk.primary }}>{brand.name?.[0]}</span>
                  </div>
                )}
              </div>
              
              {/* Right: German */}
              <div className="flex flex-col gap-2 items-start text-left">
                <span className="text-[10pt] font-bold uppercase tracking-widest" style={{ color: tk.accent }}>{brand.taglineDe}</span>
                <span className="text-[22pt] font-black tracking-tight leading-none" style={{ color: tk.primary }}>{brand.name}</span>
                {/* Decorative organic line */}
                <div className="w-16 h-[2px] mt-2 rounded-full" style={{ background: `linear-gradient(to right, ${tk.accent}, transparent)` }} />
              </div>
            </div>
            
            {/* Bottom rustic divider - centered */}
            <div className="w-32 mt-6 flex items-center justify-center gap-3">
              <div className="w-10 h-[1px]" style={{ background: `linear-gradient(to right, transparent, ${tk.accent}60)` }} />
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tk.accent }} />
                <div className="w-1 h-1 rounded-full" style={{ backgroundColor: tk.accent, opacity: 0.6 }} />
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tk.accent }} />
              </div>
              <div className="w-10 h-[1px]" style={{ background: `linear-gradient(to left, transparent, ${tk.accent}60)` }} />
            </div>
          </header>
        )}

        {/* Content */}
        <div className="grid grid-cols-3 gap-12 flex-1 overflow-hidden">
          {cols.map((colCats, ci) => (
            <div key={ci} className={ci === 1 ? 'px-6 border-x border-primary/10' : ''}>
              {colCats.map(cat => (
                <CategoryBlock 
                  key={cat.id} 
                  category={cat} 
                  brand={brand} 
                  tk={tk} 
                  itemNumberMap={itemNumberMap || {}}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Page Images - Floating Gallery */}
        {(brand.galleryImages?.filter(img => img.page === pageNum || (!img.page && pageNum === 1)).length ?? 0) > 0 && (
          <div className={`absolute inset-0 ${imageEditMode ? 'pointer-events-auto' : 'pointer-events-none'}`} style={{ zIndex: imageEditMode ? 50 : 0 }}>
            {brand.galleryImages
              ?.filter(img => img.page === pageNum || (!img.page && pageNum === 1))
              .map(img => (
                <div
                  key={img.id}
                  className={`absolute ${imageEditMode ? 'cursor-move group' : ''} ${draggingImage === img.id ? 'z-50' : ''}`}
                  style={{
                    left: `${img.x ?? 5}%`,
                    top: `${img.y ?? 70}%`,
                    width: `${img.width ?? 25}%`,
                    height: img.height ? `${img.height}%` : 'auto',
                    zIndex: imageEditMode ? (draggingImage === img.id ? 50 : 10) : 0,
                    minHeight: imageEditMode ? '30px' : 'auto',
                  }}
                  onMouseDown={(e) => {
                    if (imageEditMode) {
                      e.preventDefault();
                      e.stopPropagation();
                      setDraggingImage?.(img.id);
                    }
                  }}
                >
                  <img
                    src={img.url}
                    alt={img.captionAr || img.captionDe || ''}
                    className={`w-full h-full object-contain rounded-lg shadow-lg ${imageEditMode ? 'pointer-events-none' : 'opacity-90'}`}
                    style={{ 
                      border: imageEditMode ? `2px dashed ${tk.primary}` : `2px solid ${tk.accent}30`,
                      backgroundColor: `${tk.bg}80`
                    }}
                    draggable={false}
                  />
                  
                  {/* Edit Mode Handles */}
                  {imageEditMode && (
                    <>
                      {/* Drag Handle */}
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-grab">
                        <Move size={12} />
                      </div>

                      {/* Resize Handle */}
                      <div
                        className="absolute -bottom-2 -right-2 bg-primary text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-se-resize"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setResizingImage?.(img.id);
                        }}
                      >
                        <Maximize2 size={12} />
                      </div>

                      {/* Info Badge */}
                      <div className="absolute -bottom-6 left-0 text-[8pt] text-white bg-primary px-1.5 py-0.5 rounded whitespace-nowrap">
                        {Math.round(img.x ?? 5)}%, {Math.round(img.y ?? 70)}% | {Math.round(img.width ?? 25)}%
                      </div>
                    </>
                  )}
                  
                  {/* Caption (only when not editing) */}
                  {!imageEditMode && (img.captionAr || img.captionDe) && (
                    <div 
                      className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[6pt] font-bold whitespace-nowrap px-2 py-0.5 rounded"
                      style={{ 
                        backgroundColor: tk.primary, 
                        color: tk.bg 
                      }}
                    >
                      <span style={{ fontFamily: brand.fontAr }}>{img.captionAr}</span>
                      {img.captionAr && img.captionDe && ' / '}
                      <span style={{ fontFamily: brand.fontDe }}>{img.captionDe}</span>
                    </div>
                  )}
                </div>
              ))}
          </div>
        )}

        {/* Footer on Every Page */}
        <footer className="mt-6 pt-4 border-t border-primary/20 flex items-end justify-between gap-6 relative" style={{ zIndex: 1 }}>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4 flex-wrap text-[7pt] opacity-70">
              {brand.phone && <span className="flex items-center gap-1"><Phone size={10} /> {brand.phone}</span>}
              {brand.instagram && <span className="flex items-center gap-1"><Camera size={10} /> {brand.instagram}</span>}
              {brand.facebook && <span className="flex items-center gap-1"><Share2 size={10} /> {brand.facebook}</span>}
              {brand.whatsapp && <span className="flex items-center gap-1"><MessageCircle size={10} /> {brand.whatsapp}</span>}
              {brand.tiktok && <span className="flex items-center gap-1"><Music size={10} /> {brand.tiktok}</span>}
              {brand.website && <span className="flex items-center gap-1"><Globe size={10} /> {brand.website}</span>}
            </div>
            <div className="flex flex-col">
              <span className="text-[7.5pt] font-bold" style={{ color: tk.primary }}>
                {[brand.street, brand.buildingNo, brand.district, brand.city].filter(Boolean).join(', ')}
              </span>
              <span className="text-[8.5pt] font-bold text-right" dir="rtl" style={{ color: tk.primary, fontFamily: brand.fontAr }}>
                {[brand.streetAr, brand.buildingNoAr, brand.districtAr, brand.cityAr].filter(Boolean).join(' - ')}
              </span>
            </div>
          </div>

          {brand.qrCode && (
            <div className="flex flex-col items-center gap-1">
              <div className="p-1 bg-white rounded shadow-sm border border-primary/10">
                <QRCodeSVG value={brand.qrCode} size={45} level="M" />
              </div>
              <span className="text-[5pt] font-bold opacity-40 uppercase tracking-widest">المسح للمنيو / Scan Me</span>
            </div>
          )}

          <div className="text-[7pt] font-bold opacity-30 text-right uppercase">
            الصفحة {pageNum} / Page {pageNum}
          </div>
        </footer>
      </div>
    </div>
  );
};

const MenuPreview: FC = () => {
  const { brand, categories, updateGalleryImage } = useMenuStore();
  const tk = getTokens(brand.templateId);
  const visibleCategories = categories.filter(c => c.isVisible);
  
  // Image editing mode
  const [imageEditMode, setImageEditMode] = useState(false);
  const [draggingImage, setDraggingImage] = useState<string | null>(null);
  const [resizingImage, setResizingImage] = useState<string | null>(null);

  // Calculate item numbering map
  const itemNumberMap: Record<string, number> = {};
  let currentNum = 1;

  // We must number them in the exact order they appear in the pages/cols
  const byPageNum = visibleCategories.reduce<Record<number, Category[]>>((acc, cat) => {
    const p = cat.page || 1;
    if (!acc[p]) acc[p] = [];
    acc[p].push(cat);
    return acc;
  }, {});

  const sortedPages = Object.keys(byPageNum).map(Number).sort((a, b) => a - b);
  
  sortedPages.forEach(pNum => {
    const pCats = byPageNum[pNum];
    const cols: Category[][] = [[], [], []];
    pCats.forEach((cat, i) => cols[i % 3].push(cat));
    
    cols.forEach(col => {
      col.forEach(cat => {
        // Main items
        cat.items.filter(i => i.isVisible).forEach(item => {
          itemNumberMap[item.id] = currentNum++;
        });
        // Subcategory items
        (cat.subcategories || []).filter(s => s.isVisible).forEach(sub => {
          sub.items.filter(i => i.isVisible).forEach(item => {
            itemNumberMap[item.id] = currentNum++;
          });
        });
      });
    });
  });

  if (visibleCategories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-on-surface-variant py-24 opacity-40">
        <MapPin size={48} strokeWidth={1} />
        <p className="text-lg font-semibold">المينيو فارغ — أضف أقساماً من لوحة التحكم</p>
      </div>
    );
  }

  return (
    <div id="menu-preview-area" className="flex flex-col gap-12 pb-20 items-center">
      {/* Image Edit Mode Toggle */}
      {(brand.galleryImages?.length ?? 0) > 0 && (
        <div className="fixed top-4 right-4 z-50 print:hidden">
          <button
            onClick={() => setImageEditMode(!imageEditMode)}
            className={`px-4 py-2 rounded-lg font-bold shadow-lg transition-colors flex items-center gap-2 ${
              imageEditMode 
                ? 'bg-error text-white hover:bg-error/90' 
                : 'bg-primary text-white hover:bg-primary/90'
            }`}
          >
            <ImageIcon size={18} />
            {imageEditMode ? 'إنهاء التعديل' : 'تعديل الصور'}
          </button>
        </div>
      )}
      
      {sortedPages.length > 0 ? sortedPages.map((pageNum) => (
        <MenuPage
          key={pageNum}
          pageNum={pageNum}
          categories={byPageNum[pageNum] ?? []}
          brand={brand}
          tk={tk}
          itemNumberMap={itemNumberMap}
          imageEditMode={imageEditMode}
          onImageUpdate={updateGalleryImage}
          draggingImage={draggingImage}
          setDraggingImage={setDraggingImage}
          resizingImage={resizingImage}
          setResizingImage={setResizingImage}
        />
      )) : (
        <MenuPage
          pageNum={1}
          categories={[]}
          brand={brand}
          tk={tk}
          itemNumberMap={itemNumberMap}
          imageEditMode={imageEditMode}
          onImageUpdate={updateGalleryImage}
          draggingImage={draggingImage}
          setDraggingImage={setDraggingImage}
          resizingImage={resizingImage}
          setResizingImage={setResizingImage}
        />
      )}
    </div>
  );
};

export default MenuPreview;
