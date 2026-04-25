import { useState, useRef } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useMenuStore, PREDEFINED_TEMPLATES, ALLERGENS, DIETARY_OPTIONS, TAGS } from '../store/menuStore';
import type { Subcategory, SizeOption, GalleryImage } from '../store/menuStore';
import type { Category, MenuItem } from '../store/menuStore';
import { Plus, Trash2, GripVertical, ChevronDown, ChevronUp, Eye, EyeOff, Image as ImageIcon, Settings2, Layout, Store, MapPin, Phone, Globe, Share2, Sparkles, Download, Upload, Move, Maximize2, X } from 'lucide-react';
import { Reorder } from 'framer-motion';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { QRCodeSVG } from 'qrcode.react';

const SortableGalleryImage: FC<{ image: GalleryImage; onUpdate: (updates: Partial<GalleryImage>) => void; onRemove: () => void; pageCount: number }> = ({ image, onUpdate, onRemove, pageCount }) => {
  const { t } = useTranslation();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: image.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex flex-col gap-3 bg-surface-container-low p-3 rounded-lg ${isDragging ? 'opacity-50' : ''}`}
    >
      <div className="flex items-start gap-3">
        <button {...attributes} {...listeners} className="cursor-grab text-outline hover:text-primary transition-colors mt-1">
          <GripVertical size={16} />
        </button>
        <img src={image.url} alt="" className="w-16 h-16 object-cover rounded-lg border border-outline-variant" />
        <div className="flex-1 space-y-2">
          <input
            type="text"
            value={image.captionAr || ''}
            onChange={(e) => onUpdate({ captionAr: e.target.value })}
            placeholder={t('admin.brand.captionArPlaceholder')}
            dir="rtl"
            className="w-full px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-xs"
          />
          <input
            type="text"
            value={image.captionDe || ''}
            onChange={(e) => onUpdate({ captionDe: e.target.value })}
            placeholder={t('admin.brand.captionDePlaceholder')}
            className="w-full px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-xs"
          />
        </div>
        <button onClick={onRemove} className="p-1 text-error hover:bg-error/10 rounded transition-colors mt-1">
          <Trash2 size={14} />
        </button>
      </div>

      {/* Page & Position Controls */}
      <div className="flex flex-wrap gap-2 items-center pl-7">
        {/* Page Number */}
        <div className="flex items-center gap-1">
          <span className="text-[10pt] text-outline">صفحة:</span>
          <select
            value={image.page || 1}
            onChange={(e) => onUpdate({ page: parseInt(e.target.value) })}
            className="px-2 py-1 rounded border border-outline-variant text-xs w-14"
          >
            {Array.from({ length: Math.max(pageCount, 5) }, (_, i) => i + 1).map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
        </div>

        {/* X Position */}
        <div className="flex items-center gap-1">
          <span className="text-[10pt] text-outline">X:</span>
          <input
            type="number"
            min="0"
            max="100"
            value={image.x ?? 5}
            onChange={(e) => onUpdate({ x: parseInt(e.target.value) })}
            className="w-12 px-1 py-1 rounded border border-outline-variant text-xs text-center"
          />
          <span className="text-[8pt] text-outline">%</span>
        </div>

        {/* Y Position */}
        <div className="flex items-center gap-1">
          <span className="text-[10pt] text-outline">Y:</span>
          <input
            type="number"
            min="0"
            max="100"
            value={image.y ?? 70}
            onChange={(e) => onUpdate({ y: parseInt(e.target.value) })}
            className="w-12 px-1 py-1 rounded border border-outline-variant text-xs text-center"
          />
          <span className="text-[8pt] text-outline">%</span>
        </div>

        {/* Width */}
        <div className="flex items-center gap-1">
          <span className="text-[10pt] text-outline">عرض:</span>
          <input
            type="number"
            min="5"
            max="100"
            value={image.width ?? 25}
            onChange={(e) => onUpdate({ width: parseInt(e.target.value) })}
            className="w-12 px-1 py-1 rounded border border-outline-variant text-xs text-center"
          />
          <span className="text-[8pt] text-outline">%</span>
        </div>

        {/* Height (optional) */}
        <div className="flex items-center gap-1">
          <span className="text-[10pt] text-outline">ارتفاع:</span>
          <input
            type="number"
            min="0"
            max="100"
            value={image.height || ''}
            onChange={(e) => onUpdate({ height: e.target.value ? parseInt(e.target.value) : undefined })}
            placeholder="تلقائي"
            className="w-12 px-1 py-1 rounded border border-outline-variant text-xs text-center"
          />
          <span className="text-[8pt] text-outline">%</span>
        </div>
      </div>
    </div>
  );
};

// Visual Image Editor - Drag and drop image positioning
const VisualImageEditor: FC<{
  isOpen: boolean;
  onClose: () => void;
  page: number;
  onPageChange: (page: number) => void;
  pageCount: number;
  images: GalleryImage[];
  onUpdateImage: (id: string, updates: Partial<GalleryImage>) => void;
}> = ({ isOpen, onClose, page, onPageChange, pageCount, images, onUpdateImage }) => {
  const { t } = useTranslation();
  const pageImages = images.filter(img => img.page === page || (!img.page && page === 1));
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [resizingId, setResizingId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handleMouseMove = (e: React.MouseEvent, image: GalleryImage, type: 'move' | 'resize') => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    if (type === 'move' && draggingId === image.id) {
      const width = image.width ?? 25;
      onUpdateImage(image.id, {
        x: Math.max(0, Math.min(100 - width, x - width / 2)),
        y: Math.max(0, Math.min(90, y - 10)),
      });
    } else if (type === 'resize' && resizingId === image.id) {
      const imgX = image.x ?? 5;
      const newWidth = Math.max(5, Math.min(100 - imgX, x - imgX));
      onUpdateImage(image.id, { width: newWidth });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-outline-variant">
          <div className="flex items-center gap-3">
            <Move size={20} className="text-primary" />
            <h3 className="font-bold text-lg">{t('admin.images.visualEditor') || 'محرر الصور البصري'}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-outline">{t('admin.images.page') || 'الصفحة'}:</span>
            <select
              value={page}
              onChange={(e) => onPageChange(parseInt(e.target.value))}
              className="px-3 py-1 rounded-lg border border-outline-variant text-sm"
            >
              {Array.from({ length: pageCount }, (_, i) => i + 1).map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <button onClick={onClose} className="p-2 hover:bg-error/10 text-error rounded-lg transition-colors ml-4">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Editor Canvas */}
        <div className="flex-1 p-4 overflow-auto">
          <div
            ref={containerRef}
            className="relative bg-white mx-auto shadow-lg"
            style={{
              width: '210mm',
              height: '297mm',
              maxWidth: '100%',
              aspectRatio: '210/297',
            }}
            onMouseMove={(e) => {
              if (draggingId) {
                const img = pageImages.find(i => i.id === draggingId);
                if (img) handleMouseMove(e, img, 'move');
              }
              if (resizingId) {
                const img = pageImages.find(i => i.id === resizingId);
                if (img) handleMouseMove(e, img, 'resize');
              }
            }}
            onMouseUp={() => {
              setDraggingId(null);
              setResizingId(null);
            }}
            onMouseLeave={() => {
              setDraggingId(null);
              setResizingId(null);
            }}
          >
            {/* Page Background with grid */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  linear-gradient(to right, #ccc 1px, transparent 1px),
                  linear-gradient(to bottom, #ccc 1px, transparent 1px)
                `,
                backgroundSize: '10% 10%',
              }}
            />

            {/* Page Label */}
            <div className="absolute top-2 left-2 text-xs text-outline bg-white/80 px-2 py-1 rounded">
              {t('admin.images.pagePreview') || 'معاينة الصفحة'} {page}
            </div>

            {/* Images */}
            {pageImages.map(image => (
              <div
                key={image.id}
                className={`absolute cursor-move group ${draggingId === image.id ? 'z-50' : 'z-10'}`}
                style={{
                  left: `${image.x ?? 5}%`,
                  top: `${image.y ?? 70}%`,
                  width: `${image.width ?? 25}%`,
                  height: image.height ? `${image.height}%` : 'auto',
                  minHeight: '50px',
                }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setDraggingId(image.id);
                }}
              >
                <img
                  src={image.url}
                  alt=""
                  className="w-full h-full object-contain rounded-lg shadow-md pointer-events-none"
                  draggable={false}
                />
                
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
                    setResizingId(image.id);
                  }}
                >
                  <Maximize2 size={12} />
                </div>

                {/* Info Badge */}
                <div className="absolute -bottom-6 left-0 text-[8pt] text-outline bg-white/90 px-1.5 py-0.5 rounded whitespace-nowrap">
                  {Math.round(image.x ?? 5)}%, {Math.round(image.y ?? 70)}% | {Math.round(image.width ?? 25)}%
                </div>
              </div>
            ))}

            {/* Empty State */}
            {pageImages.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-outline">
                <div className="text-center">
                  <ImageIcon size={48} className="mx-auto mb-2 opacity-30" />
                  <p>{t('admin.images.noImagesOnPage') || 'لا توجد صور في هذه الصفحة'}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="p-3 bg-surface-container-low text-xs text-outline border-t border-outline-variant">
          <p>🖱️ <strong>{t('admin.images.dragToMove') || 'اسحب'}</strong> {t('admin.images.dragDesc') || 'لتحريك الصورة'} | 
             ↘️ <strong>{t('admin.images.dragCorner') || 'اسحب الزاوية'}</strong> {t('admin.images.resizeDesc') || ' لتغيير الحجم'}</p>
        </div>
      </div>
    </div>
  );
};

const AdminPanel: FC = () => {
  const { t } = useTranslation();
  const { brand, categories, updateBrand, addCategory, addFromTemplate, populateFullMenu, reorderCategories, exportMenu, importMenu, addGalleryImage, updateGalleryImage, removeGalleryImage, reorderGalleryImages } = useMenuStore();
  const [activeTab, setActiveTab] = useState<'menu' | 'images' | 'brand' | 'templates'>('menu');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [visualEditorOpen, setVisualEditorOpen] = useState(false);
  const [editorPage, setEditorPage] = useState(1);
  const printOptions = brand.printOptions ?? {
    pageSize: 'A4',
    printStyle: 'single',
    margins: 'normal',
    colorMode: 'color',
  };

  // Calculate total pages from categories
  const pageCount = Math.max(
    ...categories.map(c => c.page || 1),
    1
  );

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = (brand.galleryImages || []).findIndex((img) => img.id === active.id);
      const newIndex = (brand.galleryImages || []).findIndex((img) => img.id === over.id);
      const reordered = arrayMove(brand.galleryImages || [], oldIndex, newIndex).map((img, index) => ({ ...img, position: index }));
      reorderGalleryImages(reordered);
    }
  };

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      addGalleryImage(newImageUrl.trim());
      setNewImageUrl('');
    }
  };

  const handleExport = () => {
    const jsonData = exportMenu();
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${brand.name.replace(/\s+/g, '_')}_menu.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const jsonData = event.target?.result as string;
      if (confirm(t('admin.common.confirmReplace'))) {
        importMenu(jsonData);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="h-full flex flex-col">
      <header className="p-6 border-b border-outline-variant bg-white sticky top-0 z-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <Settings2 className="text-secondary" />
            {t('admin.title')}
          </h1>
          <div className="flex items-center gap-3">
            <div className="flex bg-surface-container rounded-lg p-1">
              <button
                onClick={() => setActiveTab('menu')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeTab === 'menu' ? 'bg-white shadow-sm text-primary' : 'text-outline hover:text-on-surface'}`}
              >
                {t('admin.tabs.menu')}
              </button>
              <button
                onClick={() => setActiveTab('images')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeTab === 'images' ? 'bg-white shadow-sm text-primary' : 'text-outline hover:text-on-surface'}`}
              >
                {t('admin.tabs.images') || 'الصور'}
              </button>
              <button
                onClick={() => setActiveTab('brand')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeTab === 'brand' ? 'bg-white shadow-sm text-primary' : 'text-outline hover:text-on-surface'}`}
              >
                {t('admin.tabs.brand')}
              </button>
              <button
                onClick={() => setActiveTab('templates')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeTab === 'templates' ? 'bg-white shadow-sm text-primary' : 'text-outline hover:text-on-surface'}`}
              >
                {t('admin.tabs.templates')}
              </button>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleExport}
                className="p-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                title={t('admin.print')}
              >
                <Download size={18} />
              </button>
              <label className="p-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-colors cursor-pointer" title="Import">
                <Upload size={18} />
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
              </label>
            </div>
          </div>
        </div>

        {activeTab === 'menu' && (
          <button
            onClick={addCategory}
            className="w-full flex items-center justify-center gap-2 bg-primary text-white px-4 py-3 rounded-xl font-bold hover:bg-primary-container transition-all shadow-md active:scale-95"
          >
            <Plus size={20} />
            {t('admin.addCategory')}
          </button>
        )}
      </header>

      <div className="flex-1 overflow-y-auto p-6 admin-scroll bg-surface-container-lowest">
        {activeTab === 'menu' && (
          <Reorder.Group axis="y" values={categories} onReorder={reorderCategories} className="space-y-6">
            {categories.map((category) => (
              <CategoryEditor key={category.id} category={category} t={t} />
            ))}
          </Reorder.Group>
        )}

        {activeTab === 'images' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            {/* Add New Image - URL */}
            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <ImageIcon size={20} />
                {t('admin.images.addNew') || 'إضافة صورة جديدة'}
              </div>
              
              {/* File Upload */}
              <div className="space-y-3">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-outline-variant rounded-xl cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload size={32} className="text-outline mb-2" />
                    <p className="text-sm text-outline">{t('admin.images.uploadHint') || 'اضغط لرفع صورة من جهازك'}</p>
                    <p className="text-xs text-outline-variant mt-1">PNG, JPG, GIF</p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          const base64 = reader.result as string;
                          addGalleryImage(base64);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </label>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-outline-variant"></div>
                <span className="text-xs text-outline">{t('admin.images.or') || 'أو'}</span>
                <div className="flex-1 h-px bg-outline-variant"></div>
              </div>

              {/* URL Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="رابط الصورة (Image URL)"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                  dir="ltr"
                />
                <button
                  onClick={handleAddImage}
                  className="px-4 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                  <Plus size={16} />
                  {t('admin.images.add') || 'إضافة'}
                </button>
              </div>
            </div>

            {/* Visual Editor Button */}
            {(brand.galleryImages || []).length > 0 && (
              <div className="flex justify-center">
                <button
                  onClick={() => setVisualEditorOpen(true)}
                  className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-lg"
                >
                  <Move size={20} />
                  {t('admin.images.openVisualEditor') || 'فتح المحرر البصري'}
                  <span className="text-xs opacity-80">({t('admin.images.dragAndDrop') || 'سحب وإفلات'})</span>
                </button>
              </div>
            )}

            {/* Images List */}
            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <ImageIcon size={20} />
                {t('admin.images.gallery') || 'معرض الصور'}
                <span className="text-sm font-normal text-outline">
                  ({(brand.galleryImages || []).length} {t('admin.images.count') || 'صورة'})
                </span>
              </div>
              
              {(brand.galleryImages || []).length === 0 ? (
                <div className="text-center py-8 text-outline">
                  <ImageIcon size={48} className="mx-auto mb-3 opacity-30" />
                  <p>{t('admin.images.empty') || 'لا توجد صور بعد. أضف صوراً لعرضها في المينو.'}</p>
                </div>
              ) : (
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={(brand.galleryImages || []).map(img => img.id)} strategy={verticalListSortingStrategy}>
                    <div className="space-y-3">
                      {(brand.galleryImages || [])
                        .sort((a, b) => a.position - b.position)
                        .map((image) => (
                          <SortableGalleryImage
                            key={image.id}
                            image={image}
                            onUpdate={(updates) => updateGalleryImage(image.id, updates)}
                            onRemove={() => removeGalleryImage(image.id)}
                            pageCount={pageCount}
                          />
                        ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </div>

            {/* Help Info */}
            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant">
              <h4 className="font-bold text-sm text-primary mb-2">{t('admin.images.help.title') || 'كيفية استخدام الصور:'}</h4>
              <ul className="text-xs text-outline space-y-1 list-disc list-inside">
                <li>{t('admin.images.help.page') || 'حدد رقم الصفحة التي تريد عرض الصورة فيها'}</li>
                <li>{t('admin.images.help.position') || 'X = المسافة من اليسار، Y = المسافة من الأعلى (بالنسبة %)'}</li>
                <li>{t('admin.images.help.size') || 'العرض = حجم الصورة، اترك الارتفاع فارغاً للحجم التلقائي'}</li>
                <li>{t('admin.images.help.drag') || 'اسحب الصور باستخدام الـ ☰ لإعادة ترتيبها'}</li>
              </ul>
            </div>

            {/* Visual Image Editor Modal */}
            <VisualImageEditor
              isOpen={visualEditorOpen}
              onClose={() => setVisualEditorOpen(false)}
              page={editorPage}
              onPageChange={setEditorPage}
              pageCount={pageCount}
              images={brand.galleryImages || []}
              onUpdateImage={updateGalleryImage}
            />
          </div>
        )}

        {activeTab === 'brand' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Store size={20} />
                {t('admin.brand.details')}
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-6">
                  <div className="relative group">
                    <div className="h-20 w-20 rounded-2xl bg-surface-container border-2 border-dashed border-outline-variant flex items-center justify-center overflow-hidden">
                      {brand.logo ? (
                        <img src={brand.logo} alt="Logo" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="text-outline" size={24} />
                      )}
                    </div>
                    <label className="absolute inset-0 cursor-pointer flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl text-white text-[10px] font-bold uppercase">
                      {t('admin.brand.logoHint')}
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => updateBrand({ logo: reader.result as string });
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder={`${t('admin.brand.name')} (DE)`}
                        value={brand.name}
                        onChange={(e) => updateBrand({ name: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none font-bold text-lg"
                      />
                      <input
                        type="text"
                        placeholder={`${t('admin.brand.name')} (AR)`}
                        value={brand.nameAr}
                        onChange={(e) => updateBrand({ nameAr: e.target.value })}
                        dir="rtl"
                        className="w-full px-4 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none font-bold text-lg"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder={`${t('admin.brand.tagline')} (DE)`}
                    value={brand.taglineDe}
                    onChange={(e) => updateBrand({ taglineDe: e.target.value })}
                    className="px-4 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none"
                  />
                  <input
                    type="text"
                    placeholder={`${t('admin.brand.tagline')} (AR)`}
                    value={brand.taglineAr}
                    onChange={(e) => updateBrand({ taglineAr: e.target.value })}
                    dir="rtl"
                    className="px-4 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-secondary font-bold">
                <MapPin size={20} />
                {t('admin.brand.social')}
              </div>
              <div className="space-y-3">

                {/* ── Street & Building ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-outline uppercase tracking-widest">{t('admin.brand.address')} (DE)</label>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-outline-variant focus-within:ring-2 focus-within:ring-primary bg-white">
                      <MapPin size={14} className="text-outline flex-shrink-0" />
                      <input
                        type="text"
                        placeholder="Musterstraße 12"
                        value={brand.street || ''}
                        onChange={(e) => updateBrand({ street: e.target.value })}
                        className="flex-1 py-0.5 bg-transparent outline-none text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-outline uppercase tracking-widest" dir="rtl">{t('admin.brand.address')} (AR)</label>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-outline-variant focus-within:ring-2 focus-within:ring-primary bg-white">
                      <input
                        type="text"
                        placeholder="شارع المطعم ١٢"
                        value={brand.streetAr || ''}
                        onChange={(e) => updateBrand({ streetAr: e.target.value })}
                        dir="rtl"
                        className="flex-1 py-0.5 bg-transparent outline-none text-sm"
                      />
                      <MapPin size={14} className="text-outline flex-shrink-0" />
                    </div>
                  </div>
                </div>

                {/* ── District & Floor ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-outline uppercase tracking-widest">Bezirk (DE)</label>
                      <input
                        type="text"
                        placeholder="Mitte"
                        value={brand.district || ''}
                        onChange={(e) => updateBrand({ district: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-outline uppercase tracking-widest">Etage (DE)</label>
                      <input
                        type="text"
                        placeholder="1. OG"
                        value={brand.floor || ''}
                        onChange={(e) => updateBrand({ floor: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-outline uppercase tracking-widest" dir="rtl">الحي (AR)</label>
                      <input
                        type="text"
                        placeholder="وسط المدينة"
                        value={brand.districtAr || ''}
                        onChange={(e) => updateBrand({ districtAr: e.target.value })}
                        dir="rtl"
                        className="w-full px-3 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-outline uppercase tracking-widest" dir="rtl">الطابق (AR)</label>
                      <input
                        type="text"
                        placeholder="الطابق الأول"
                        value={brand.floorAr || ''}
                        onChange={(e) => updateBrand({ floorAr: e.target.value })}
                        dir="rtl"
                        className="w-full px-3 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* ── PLZ + City ── */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="grid grid-cols-5 gap-2">
                    <input
                      type="text"
                      placeholder="PLZ"
                      value={brand.postalCode || ''}
                      onChange={(e) => updateBrand({ postalCode: e.target.value })}
                      className="col-span-2 px-3 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Stadt (Stadt)"
                      value={brand.city || ''}
                      onChange={(e) => updateBrand({ city: e.target.value })}
                      className="col-span-3 px-3 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="المدينة (AR)"
                      value={brand.cityAr || ''}
                      onChange={(e) => updateBrand({ cityAr: e.target.value })}
                      dir="rtl"
                      className="w-full px-3 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                    />
                  </div>
                </div>

                {/* ── Country ── */}
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={brand.country || 'Deutschland'}
                    onChange={(e) => updateBrand({ country: e.target.value })}
                    className="px-3 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm bg-white"
                  >
                    <option value="Deutschland">🇩🇪 Deutschland</option>
                    <option value="Österreich">🇦🇹 Österreich</option>
                    <option value="Schweiz">🇨🇭 Schweiz</option>
                    <option value="Niederlande">🇳🇱 Niederlande</option>
                    <option value="Belgien">🇧🇪 Belgien</option>
                    <option value="Frankreich">🇫🇷 Frankreich</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Bundesland / Kanton"
                    value={brand.region || ''}
                    onChange={(e) => updateBrand({ region: e.target.value })}
                    className="px-3 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                  />
                </div>

                {/* ── Phones ── */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-outline-variant focus-within:ring-2 focus-within:ring-primary bg-surface-container">
                    <Phone size={15} className="text-outline flex-shrink-0" />
                    <input
                      type="tel"
                      placeholder={t('admin.brand.phonePlaceholder')}
                      value={brand.phone}
                      onChange={(e) => updateBrand({ phone: e.target.value })}
                      className="flex-1 py-0.5 bg-transparent outline-none text-sm"
                    />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-outline-variant focus-within:ring-2 focus-within:ring-primary bg-surface-container">
                    <Phone size={15} className="text-outline flex-shrink-0" />
                    <input
                      type="tel"
                      placeholder={t('admin.brand.faxPlaceholder')}
                      value={brand.fax || ''}
                      onChange={(e) => updateBrand({ fax: e.target.value })}
                      className="flex-1 py-0.5 bg-transparent outline-none text-sm"
                    />
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-tertiary font-bold">
                <Globe size={20} />
                {t('admin.brand.socialMedia')}
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-surface-container rounded-xl px-4">
                  <Globe size={18} className="text-outline" />
                  <input
                    type="text"
                    placeholder={t('admin.brand.instagramPlaceholder')}
                    value={brand.instagram}
                    onChange={(e) => updateBrand({ instagram: e.target.value })}
                    className="flex-1 py-3 bg-transparent outline-none"
                  />
                </div>
                <div className="flex items-center gap-3 bg-surface-container rounded-xl px-4">
                  <Share2 size={18} className="text-outline" />
                  <input
                    type="text"
                    placeholder={t('admin.brand.facebookPlaceholder')}
                    value={brand.facebook}
                    onChange={(e) => updateBrand({ facebook: e.target.value })}
                    className="flex-1 py-3 bg-transparent outline-none"
                  />
                </div>
                <div className="flex items-center gap-3 bg-surface-container rounded-xl px-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-outline"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
                  <input
                    type="text"
                    placeholder={t('admin.brand.tiktokPlaceholder')}
                    value={brand.tiktok}
                    onChange={(e) => updateBrand({ tiktok: e.target.value })}
                    className="flex-1 py-3 bg-transparent outline-none"
                  />
                </div>
                <div className="flex items-center gap-3 bg-surface-container rounded-xl px-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-outline"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.7 8.38 8.38 0 0 1 3.8.9L22 2l-2 5.1Z" /></svg>
                  <input
                    type="text"
                    placeholder={t('admin.brand.whatsappPlaceholder')}
                    value={brand.whatsapp}
                    onChange={(e) => updateBrand({ whatsapp: e.target.value })}
                    className="flex-1 py-3 bg-transparent outline-none"
                  />
                </div>
                <div className="flex items-center gap-3 bg-surface-container rounded-xl px-4">
                  <Globe size={18} className="text-outline" />
                  <input
                    type="text"
                    placeholder={t('admin.brand.websitePlaceholder')}
                    value={brand.website}
                    onChange={(e) => updateBrand({ website: e.target.value })}
                    className="flex-1 py-3 bg-transparent outline-none"
                  />
                </div>
                <div className="flex items-center gap-3 bg-surface-container rounded-xl px-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-outline"><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>
                  <input
                    type="text"
                    placeholder="Twitter (X)"
                    value={brand.twitter}
                    onChange={(e) => updateBrand({ twitter: e.target.value })}
                    className="flex-1 py-3 bg-transparent outline-none"
                  />
                </div>
                <div className="flex items-center gap-3 bg-surface-container rounded-xl px-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-outline"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.11 1 12 1 12s0 3.89.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.89 23 12 23 12s0-3.89-.46-5.58z" /><path d="M9.75 15.02l5.75-3.02-5.75-3.02v6.04z" /></svg>
                  <input
                    type="text"
                    placeholder="YouTube channel"
                    value={brand.youtube}
                    onChange={(e) => updateBrand({ youtube: e.target.value })}
                    className="flex-1 py-3 bg-transparent outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Layout size={20} />
                {t('admin.brand.cover')}
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{t('admin.brand.enableCoverPage')}</span>
                  <button
                    onClick={() => updateBrand({ enableCoverPage: !brand.enableCoverPage })}
                    className={`w-12 h-6 rounded-full transition-colors ${brand.enableCoverPage ? 'bg-primary' : 'bg-surface-container'}`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${brand.enableCoverPage ? 'translate-x-6' : 'translate-x-0.5'}`} />
                  </button>
                </div>
                <div className="flex items-center gap-3 bg-surface-container rounded-xl px-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-outline"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <input
                    type="email"
                    placeholder="Email"
                    value={brand.email || ''}
                    onChange={(e) => updateBrand({ email: e.target.value })}
                    className="flex-1 py-3 bg-transparent outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Working Hours (DE)"
                    value={brand.workingHoursDe || ''}
                    onChange={(e) => updateBrand({ workingHoursDe: e.target.value })}
                    className="px-4 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                  />
                  <input
                    type="text"
                    placeholder="ساعات العمل (AR)"
                    value={brand.workingHoursAr || ''}
                    onChange={(e) => updateBrand({ workingHoursAr: e.target.value })}
                    dir="rtl"
                    className="px-4 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Settings2 size={20} />
                Print Options (خيارات الطباعة)
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-outline uppercase tracking-wider mb-2 block">{t('admin.brand.pageSize')}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['A4', 'A3', 'Letter'].map((size) => (
                      <button
                        key={size}
                        onClick={() => updateBrand({ printOptions: { ...printOptions, pageSize: size as 'A4' | 'A3' | 'Letter' } })}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${printOptions.pageSize === size ? 'bg-primary text-white' : 'bg-surface-container text-outline hover:border-outline'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-outline uppercase tracking-wider mb-2 block">{t('admin.brand.printStyle')}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'single', label: 'Single' },
                      { id: 'booklet', label: 'Booklet' },
                      { id: 'flyer', label: 'Flyer' },
                    ].map((style) => (
                      <button
                        key={style.id}
                        onClick={() => updateBrand({ printOptions: { ...printOptions, printStyle: style.id as 'single' | 'booklet' | 'flyer' } })}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${printOptions.printStyle === style.id ? 'bg-primary text-white' : 'bg-surface-container text-outline hover:border-outline'}`}
                      >
                        {style.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-outline uppercase tracking-wider mb-2 block">{t('admin.brand.margins')}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'narrow', label: 'Narrow' },
                      { id: 'normal', label: 'Normal' },
                      { id: 'wide', label: 'Wide' },
                    ].map((margin) => (
                      <button
                        key={margin.id}
                        onClick={() => updateBrand({ printOptions: { ...printOptions, margins: margin.id as 'narrow' | 'normal' | 'wide' } })}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${printOptions.margins === margin.id ? 'bg-primary text-white' : 'bg-surface-container text-outline hover:border-outline'}`}
                      >
                        {margin.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-outline uppercase tracking-wider mb-2 block">{t('admin.brand.colorMode')}</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'color', label: 'Color' },
                      { id: 'grayscale', label: 'Grayscale' },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => updateBrand({ printOptions: { ...printOptions, colorMode: mode.id as 'color' | 'grayscale' } })}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${printOptions.colorMode === mode.id ? 'bg-primary text-white' : 'bg-surface-container text-outline hover:border-outline'}`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Layout size={20} />
                Menu Template
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'heritage', name: 'Heritage', color: 'bg-[#81000a]' },
                  { id: 'modern', name: 'Modern', color: 'bg-[#1a1c1e]' },
                  { id: 'rustic', name: 'Rustic', color: 'bg-[#944a00]' },
                ].map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => updateBrand({ templateId: tpl.id as any })}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${brand.templateId === tpl.id ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-outline'}`}
                  >
                    <div className={`w-full aspect-video rounded-lg shadow-inner ${tpl.color}`} />
                    <span className="text-[10px] font-black uppercase tracking-widest">{tpl.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Share2 size={20} />
                {t('admin.brand.qrCode')}
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-surface-container rounded-xl px-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-outline"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16h.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>
                  <input
                    type="text"
                    placeholder="QR Code URL (Website, Menu, etc.)"
                    value={brand.qrCode || ''}
                    onChange={(e) => updateBrand({ qrCode: e.target.value })}
                    className="flex-1 py-3 bg-transparent outline-none"
                  />
                </div>
                {brand.qrCode && (
                  <div className="flex flex-col items-center gap-3 p-4 bg-surface-container-low rounded-xl">
                    <div className="bg-white p-3 rounded-xl shadow-sm border border-outline-variant">
                      <QRCodeSVG
                        value={brand.qrCode}
                        size={128}
                        level="M"
                        includeMargin={false}
                      />
                    </div>
                    <p className="text-xs text-on-surface-variant text-center">
                      هذا الرمز سيظهر في ذيل المينيو المطبوع
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Layout size={20} />
                {t('admin.brand.typography')}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-outline uppercase tracking-widest">Latin Font (DE)</label>
                  <select
                    value={brand.fontDe}
                    onChange={(e) => updateBrand({ fontDe: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none bg-white text-sm"
                  >
                    <option value="Epilogue">Modern (Epilogue)</option>
                    <option value="Playfair Display">Heritage (Playfair)</option>
                    <option value="Montserrat">Elegant (Montserrat)</option>
                    <option value="Inter">Clean (Inter)</option>
                    <option value="Lato">Professional (Lato)</option>
                    <option value="Merriweather">Classic (Merriweather)</option>
                  </select>
                </div>
                <div className="space-y-2 text-right">
                  <label className="text-[10px] font-black text-outline uppercase tracking-widest">الخط العربي (AR)</label>
                  <select
                    value={brand.fontAr}
                    onChange={(e) => updateBrand({ fontAr: e.target.value })}
                    dir="rtl"
                    className="w-full px-4 py-2 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary outline-none bg-white text-sm"
                  >
                    <option value="Cairo">عصري (Cairo)</option>
                    <option value="Amiri">تراثي (Amiri)</option>
                    <option value="Tajawal">أنيق (Tajawal)</option>
                    <option value="Almarai">واضح (Almarai)</option>
                    <option value="IBM Plex Sans Arabic">احترافي (IBM Plex)</option>
                    <option value="Noto Naskh Arabic">كلاسيكي (Noto Naskh)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <ImageIcon size={20} />
                {t('admin.brand.quality')}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'low', label: 'Low (سريع)', desc: 'تحميل أسرع' },
                  { id: 'medium', label: 'Medium (متوسط)', desc: 'توازن' },
                  { id: 'high', label: 'High (عالي)', desc: 'أفضل جودة' },
                ].map((quality) => (
                  <button
                    key={quality.id}
                    onClick={() => updateBrand({ imageQuality: quality.id as 'low' | 'medium' | 'high' })}
                    className={`p-3 rounded-xl border-2 transition-all text-center ${brand.imageQuality === quality.id ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-outline'}`}
                  >
                    <div className="text-sm font-bold text-primary">{quality.label}</div>
                    <div className="text-[10px] text-outline mt-1">{quality.desc}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

        {activeTab === 'templates' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/20 flex flex-col items-center gap-4 text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary">{t('admin.common.autofill')}</h3>
                <p className="text-sm text-on-surface-variant max-w-sm">
                  {t('admin.common.confirmReplace')}
                </p>
              </div>
              <button 
                onClick={() => {
                  if (confirm('This will replace your current menu items. Continue?')) {
                    populateFullMenu();
                    setActiveTab('menu');
                  }
                }}
                className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 flex items-center gap-2"
              >
                <Layout size={18} />
                {t('admin.common.continue')}
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold text-outline uppercase tracking-wider">{t('admin.brand.addSections')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PREDEFINED_TEMPLATES.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => {
                      addFromTemplate(template.id);
                      setActiveTab('menu');
                    }}
                    className="group flex items-center justify-between p-4 bg-white rounded-2xl border border-outline-variant hover:border-primary transition-all text-left shadow-sm hover:shadow-md"
                  >
                    <div>
                      <h3 className="font-bold text-on-surface text-sm">{template.titleDe}</h3>
                      <p className="text-xs text-on-surface-variant font-medium" dir="rtl">{template.titleAr}</p>
                    </div>
                    <div className="bg-primary/10 text-primary p-2 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                      <Plus size={18} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const SubcategoryEditor: FC<{ categoryId: string; subcategory: Subcategory; t: any }> = ({ categoryId, subcategory, t }) => {
  const { updateSubcategory, removeSubcategory, addItemToSubcategory } = useMenuStore();
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="ml-4 mt-4 border-l-2 border-outline-variant pl-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 flex-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-outline hover:text-primary transition-colors"
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <input
            type="text"
            value={subcategory.titleDe}
            onChange={(e) => updateSubcategory(categoryId, subcategory.id, { titleDe: e.target.value })}
            className="flex-1 px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-sm font-semibold"
          />
          <input
            type="text"
            value={subcategory.titleAr}
            onChange={(e) => updateSubcategory(categoryId, subcategory.id, { titleAr: e.target.value })}
            dir="rtl"
            className="flex-1 px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-sm font-semibold"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => updateSubcategory(categoryId, subcategory.id, { isVisible: !subcategory.isVisible })}
            className={`p-1.5 rounded-lg transition-colors ${subcategory.isVisible ? 'text-primary bg-primary/10' : 'text-outline bg-surface-container'}`}
          >
            {subcategory.isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
          <button
            onClick={() => removeSubcategory(categoryId, subcategory.id)}
            className="p-1.5 text-error hover:bg-error/10 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="space-y-2">
          <button
            onClick={() => addItemToSubcategory(categoryId, subcategory.id)}
            className="w-full py-2 px-3 rounded-lg border border-dashed border-outline-variant text-outline hover:border-primary hover:text-primary transition-colors text-sm font-medium flex items-center justify-center gap-2"
          >
            <Plus size={14} />
            {t('admin.addItem')}
          </button>
          <Reorder.Group axis="y" values={subcategory.items} onReorder={(newOrder) => updateSubcategory(categoryId, subcategory.id, { items: newOrder })}>
            {subcategory.items.map((item) => (
              <SubcategoryItemEditor
                key={item.id}
                categoryId={categoryId}
                subcategoryId={subcategory.id}
                item={item}
                t={t}
              />
            ))}
          </Reorder.Group>
        </div>
      )}
    </div>
  );
};

const SubcategoryItemEditor: FC<{ categoryId: string; subcategoryId: string; item: MenuItem; t: any }> = ({ categoryId, subcategoryId, item, t }) => {
  const { removeItemFromSubcategory, updateItemInSubcategory } = useMenuStore();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const toggleAllergen = (allergenId: string) => {
    const currentAllergens = item.allergens || [];
    const newAllergens = currentAllergens.includes(allergenId)
      ? currentAllergens.filter(id => id !== allergenId)
      : [...currentAllergens, allergenId];
    updateItemInSubcategory(categoryId, subcategoryId, item.id, { allergens: newAllergens });
  };

  const toggleDietary = (dietaryId: string) => {
    const currentDietary = item.dietary || [];
    const newDietary = currentDietary.includes(dietaryId)
      ? currentDietary.filter(id => id !== dietaryId)
      : [...currentDietary, dietaryId];
    updateItemInSubcategory(categoryId, subcategoryId, item.id, { dietary: newDietary });
  };

  const toggleTag = (tagId: string) => {
    const currentTags = item.tags || [];
    const newTags = currentTags.includes(tagId)
      ? currentTags.filter(id => id !== tagId)
      : [...currentTags, tagId];
    updateItemInSubcategory(categoryId, subcategoryId, item.id, { tags: newTags });
  };

  return (
    <Reorder.Item
      value={item}
      className="p-3 rounded-lg border border-outline-variant bg-surface-container-lowest shadow-sm space-y-3"
    >
      <div className="flex items-center gap-3">
        <GripVertical className="text-outline cursor-grab active:cursor-grabbing" size={16} />
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-2">
          <input
            type="text"
            value={item.nameDe}
            onChange={(e) => updateItemInSubcategory(categoryId, subcategoryId, item.id, { nameDe: e.target.value })}
            placeholder={t('admin.itemNameDe')}
            className="px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-sm font-semibold"
          />
          <input
            type="text"
            value={item.nameAr}
            onChange={(e) => updateItemInSubcategory(categoryId, subcategoryId, item.id, { nameAr: e.target.value })}
            placeholder={t('admin.itemNameAr')}
            dir="rtl"
            className="px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-sm font-semibold"
          />
        </div>
        <input
          type="text"
          value={item.price}
          onChange={(e) => updateItemInSubcategory(categoryId, subcategoryId, item.id, { price: e.target.value })}
          className="w-16 px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-sm font-bold text-secondary"
        />
        <button
          onClick={() => updateItemInSubcategory(categoryId, subcategoryId, item.id, { isVisible: !item.isVisible })}
          className={`p-1.5 rounded-lg transition-colors ${item.isVisible ? 'text-primary bg-primary/10' : 'text-outline bg-surface-container'}`}
        >
          {item.isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
        </button>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`p-1.5 rounded-lg transition-colors ${showAdvanced ? 'text-secondary bg-secondary/10' : 'text-outline bg-surface-container'}`}
        >
          <Settings2 size={16} />
        </button>
        <button
          onClick={() => removeItemFromSubcategory(categoryId, subcategoryId, item.id)}
          className="p-1.5 text-error hover:bg-error/10 rounded-lg transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {showAdvanced && (
        <div className="pt-2 border-t border-outline-variant space-y-2">
          <div className="flex flex-wrap gap-1">
            {ALLERGENS.map((allergen) => (
              <button
                key={allergen.id}
                onClick={() => toggleAllergen(allergen.id)}
                className={`px-2 py-0.5 rounded text-xs font-medium transition-all ${
                  (item.allergens || []).includes(allergen.id)
                    ? 'bg-error/10 text-error border border-error'
                    : 'bg-surface-container text-outline border border-outline-variant'
                }`}
              >
                {allergen.icon} {allergen.labelDe}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1">
            {DIETARY_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => toggleDietary(option.id)}
                className={`px-2 py-0.5 rounded text-xs font-medium transition-all ${
                  (item.dietary || []).includes(option.id)
                    ? 'bg-green-500/10 text-green-600 border border-green-500'
                    : 'bg-surface-container text-outline border border-outline-variant'
                }`}
              >
                {option.icon} {option.labelDe}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1">
            {TAGS.map((tag) => (
              <button
                key={tag.id}
                onClick={() => toggleTag(tag.id)}
                className={`px-2 py-0.5 rounded text-xs font-medium transition-all ${
                  (item.tags || []).includes(tag.id)
                    ? `${tag.color}/20 text-current border border-current`
                    : 'bg-surface-container text-outline border border-outline-variant'
                }`}
              >
                {tag.icon} {tag.labelDe}
              </button>
            ))}
          </div>
        </div>
      )}
    </Reorder.Item>
  );
};

const CategoryEditor: FC<{ category: Category; t: any }> = ({ category, t }) => {
  const { updateCategory, removeCategory, addItem, reorderItems, addSubcategory } = useMenuStore();
  const [isExpanded, setIsExpanded] = useState(category.page === 1);

  return (
    <Reorder.Item
      value={category}
      className="bg-white rounded-2xl border border-outline-variant shadow-sm overflow-hidden"
    >
      <div className="flex items-center justify-between p-4 bg-surface-container-lowest border-b border-outline-variant select-none">
        <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
          <GripVertical className="text-outline cursor-grab active:cursor-grabbing" size={20} />
          <div className="flex-1 space-y-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={category.titleDe}
                onChange={(e) => { e.stopPropagation(); updateCategory(category.id, { titleDe: e.target.value }); }}
                onClick={(e) => e.stopPropagation()}
                placeholder={t('admin.categoryTitleDe')}
                className="px-3 py-1.5 rounded border border-outline-variant focus:ring-2 focus:ring-primary outline-none transition-all font-bold"
              />
              <input
                type="text"
                value={category.titleAr}
                onChange={(e) => { e.stopPropagation(); updateCategory(category.id, { titleAr: e.target.value }); }}
                onClick={(e) => e.stopPropagation()}
                placeholder={t('admin.categoryTitleAr')}
                dir="rtl"
                className="px-3 py-1.5 rounded border border-outline-variant focus:ring-2 focus:ring-primary outline-none transition-all font-bold"
              />
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); updateCategory(category.id, { icon: category.icon ? undefined : 'default' }); }}
              className={`text-xs flex items-center gap-1.5 font-bold transition-colors ${category.icon ? 'text-secondary' : 'text-outline hover:text-on-surface'}`}
            >
              <Layout size={14} />
              {category.icon ? t('admin.category.iconEnabled') : t('admin.category.addIcon')}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-4">
          <div className="flex items-center gap-1.5 bg-surface-container-high rounded px-2 py-1 border border-outline-variant">
            <span className="text-[10px] font-black text-outline uppercase tracking-wider">{t('admin.category.page')}</span>
            <input 
              type="number"
              min={1}
              value={category.page || 1}
              onChange={(e) => updateCategory(category.id, { page: Math.max(1, parseInt(e.target.value) || 1) })}
              className="w-10 bg-transparent text-xs font-bold text-primary focus:outline-none text-center"
            />
          </div>
          <button
            onClick={() => updateCategory(category.id, { isVisible: !category.isVisible })}
            className={`p-2 rounded-lg transition-colors ${category.isVisible ? 'text-primary bg-primary/10' : 'text-outline bg-surface-container'}`}
          >
            {category.isVisible ? <Eye size={20} /> : <EyeOff size={20} />}
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 hover:bg-surface-container rounded-lg transition-colors"
          >
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          <button
            onClick={() => removeCategory(category.id)}
            className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 space-y-4 bg-white">
          <button
            onClick={() => addSubcategory(category.id)}
            className="w-full py-2 px-3 rounded-lg border border-dashed border-outline-variant text-outline hover:border-primary hover:text-primary transition-colors text-sm font-medium flex items-center justify-center gap-2 mb-4"
          >
            <Plus size={14} />
            {t('admin.addSubcategory')}
          </button>
          {(category.subcategories || []).map((subcategory) => (
            <SubcategoryEditor
              key={subcategory.id}
              categoryId={category.id}
              subcategory={subcategory}
              t={t}
            />
          ))}
          <Reorder.Group axis="y" values={category.items} onReorder={(items) => reorderItems(category.id, items)} className="space-y-3">
            {category.items.map((item) => (
              <ItemEditor key={item.id} categoryId={category.id} item={item} />
            ))}
          </Reorder.Group>
          
          <button
            onClick={() => addItem(category.id)}
            className="w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-outline-variant text-outline rounded-xl hover:border-secondary hover:text-secondary transition-all font-bold"
          >
            <Plus size={20} />
            {t('admin.addItem')}
          </button>
        </div>
      )}
    </Reorder.Item>
  );
};

const ItemEditor: FC<{ categoryId: string; item: MenuItem }> = ({ categoryId, item }) => {
  const { t } = useTranslation();
  const { updateItem, removeItem } = useMenuStore();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const toggleAllergen = (allergenId: string) => {
    const currentAllergens = item.allergens || [];
    const newAllergens = currentAllergens.includes(allergenId)
      ? currentAllergens.filter(id => id !== allergenId)
      : [...currentAllergens, allergenId];
    updateItem(categoryId, item.id, { allergens: newAllergens });
  };

  const toggleDietary = (dietaryId: string) => {
    const currentDietary = item.dietary || [];
    const newDietary = currentDietary.includes(dietaryId)
      ? currentDietary.filter(id => id !== dietaryId)
      : [...currentDietary, dietaryId];
    updateItem(categoryId, item.id, { dietary: newDietary });
  };

  const toggleTag = (tagId: string) => {
    const currentTags = item.tags || [];
    const newTags = currentTags.includes(tagId)
      ? currentTags.filter(id => id !== tagId)
      : [...currentTags, tagId];
    updateItem(categoryId, item.id, { tags: newTags });
  };

  const addSizeOption = () => {
    const newSizeOption: SizeOption = {
      id: Math.random().toString(36).substring(2, 11),
      labelAr: 'حجم جديد',
      labelDe: 'Neue Größe',
      price: '0,00 €',
    };
    updateItem(categoryId, item.id, { sizeOptions: [...(item.sizeOptions || []), newSizeOption] });
  };

  const updateSizeOption = (sizeId: string, updates: Partial<SizeOption>) => {
    const newSizeOptions = (item.sizeOptions || []).map(size =>
      size.id === sizeId ? { ...size, ...updates } : size
    );
    updateItem(categoryId, item.id, { sizeOptions: newSizeOptions });
  };

  const removeSizeOption = (sizeId: string) => {
    const newSizeOptions = (item.sizeOptions || []).filter(size => size.id !== sizeId);
    updateItem(categoryId, item.id, { sizeOptions: newSizeOptions });
  };

  return (
    <Reorder.Item
      value={item}
      className="p-4 rounded-lg border border-outline-variant bg-surface-container-lowest shadow-sm space-y-4"
    >
      <div className="flex items-center gap-4">
        <GripVertical className="text-outline cursor-grab active:cursor-grabbing" size={18} />
        
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-2">
            <input
              type="text"
              value={item.nameDe}
              onChange={(e) => updateItem(categoryId, item.id, { nameDe: e.target.value })}
              placeholder={t('admin.itemNameDe')}
              className="w-full px-3 py-1.5 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none font-semibold text-sm"
            />
            <textarea
              value={item.descriptionDe}
              onChange={(e) => updateItem(categoryId, item.id, { descriptionDe: e.target.value })}
              placeholder={t('admin.descDe')}
              className="w-full px-3 py-1.5 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-xs h-16 resize-none"
            />
          </div>
          <div className="space-y-2 text-right" dir="rtl">
            <input
              type="text"
              value={item.nameAr}
              onChange={(e) => updateItem(categoryId, item.id, { nameAr: e.target.value })}
              placeholder={t('admin.itemNameAr')}
              className="w-full px-3 py-1.5 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none font-semibold text-sm"
            />
            <textarea
              value={item.descriptionAr}
              onChange={(e) => updateItem(categoryId, item.id, { descriptionAr: e.target.value })}
              placeholder={t('admin.descAr')}
              className="w-full px-3 py-1.5 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-xs h-16 resize-none"
            />
          </div>
        </div>
      </div>

        <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-outline uppercase tracking-wider">{t('admin.price')}</label>
              <input
                type="text"
                value={item.price}
                onChange={(e) => updateItem(categoryId, item.id, { price: e.target.value })}
                className="w-20 px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-sm font-bold text-secondary"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-surface-container border border-outline-variant flex items-center justify-center overflow-hidden">
                {item.image ? (
                  <img src={item.image} alt={item.nameDe} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon size={16} className="text-outline" />
                )}
              </div>
              <label className="cursor-pointer text-xs font-bold text-primary hover:underline">
                {item.image ? t('admin.item.changePhoto') : t('admin.item.addPhoto')}
                <input 
                  type="file" 
                  className="hidden" 
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => updateItem(categoryId, item.id, { image: reader.result as string });
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </label>
              {item.image && (
                <button 
                  onClick={() => updateItem(categoryId, item.id, { image: undefined })}
                  className="text-error text-[10px] font-bold uppercase hover:underline"
                >
                  {t('admin.item.removePhoto')}
                </button>
              )}
            </div>
          </div>

        <div className="flex items-center gap-2">
           <button
            onClick={() => updateItem(categoryId, item.id, { isVisible: !item.isVisible })}
            className={`p-2 rounded-lg transition-colors ${item.isVisible ? 'text-primary bg-primary/10' : 'text-outline bg-surface-container'}`}
          >
            {item.isVisible ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
            <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`p-2 rounded-lg transition-colors ${showAdvanced ? 'text-secondary bg-secondary/10' : 'text-outline bg-surface-container'}`}
            title={t('admin.item.advanced')}
          >
            <Settings2 size={18} />
          </button>
          <button
            onClick={() => removeItem(categoryId, item.id)}
            className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {showAdvanced && (
        <div className="pt-4 border-t border-outline-variant space-y-4">
          {/* Allergens */}
          <div>
            <label className="text-xs font-bold text-outline uppercase tracking-wider mb-2 block">{t('admin.item.allergens')}</label>
            <div className="flex flex-wrap gap-2">
              {ALLERGENS.map((allergen) => (
                <button
                  key={allergen.id}
                  onClick={() => toggleAllergen(allergen.id)}
                  className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
                    (item.allergens || []).includes(allergen.id)
                      ? 'bg-error/10 text-error border border-error'
                      : 'bg-surface-container text-outline border border-outline-variant hover:border-outline'
                  }`}
                >
                  <span className="mr-1">{allergen.icon}</span>
                  {t('common.language') === 'ar' ? allergen.labelAr : allergen.labelDe} / {t('common.language') === 'ar' ? allergen.labelDe : allergen.labelAr}
                </button>
              ))}
            </div>
          </div>

          {/* Dietary Options */}
          <div>
            <label className="text-xs font-bold text-outline uppercase tracking-wider mb-2 block">{t('admin.item.dietary')}</label>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => toggleDietary(option.id)}
                  className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
                    (item.dietary || []).includes(option.id)
                      ? 'bg-green-500/10 text-green-600 border border-green-500'
                      : 'bg-surface-container text-outline border border-outline-variant hover:border-outline'
                  }`}
                >
                  <span className="mr-1">{option.icon}</span>
                  {t('common.language') === 'ar' ? option.labelAr : option.labelDe} / {t('common.language') === 'ar' ? option.labelDe : option.labelAr}
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="text-xs font-bold text-outline uppercase tracking-wider mb-2 block">{t('admin.item.tags')}</label>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <button
                  key={tag.id}
                  onClick={() => toggleTag(tag.id)}
                  className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
                    (item.tags || []).includes(tag.id)
                      ? `${tag.color}/20 text-current border border-current`
                      : 'bg-surface-container text-outline border border-outline-variant hover:border-outline'
                  }`}
                >
                  <span className="mr-1">{tag.icon}</span>
                  {t('common.language') === 'ar' ? tag.labelAr : tag.labelDe} / {t('common.language') === 'ar' ? tag.labelDe : tag.labelAr}
                </button>
              ))}
            </div>
          </div>

          {/* Size Options */}
          <div>
            <label className="text-xs font-bold text-outline uppercase tracking-wider mb-2 block">{t('admin.item.sizeOptions')}</label>
            <div className="space-y-2">
              {(item.sizeOptions || []).map((size) => (
                <div key={size.id} className="flex items-center gap-2 bg-surface-container-low p-2 rounded-lg">
                  <input
                    type="text"
                    value={size.labelDe}
                    onChange={(e) => updateSizeOption(size.id, { labelDe: e.target.value })}
                    placeholder={t('admin.item.sizePlaceholderDe')}
                    className="flex-1 px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-xs"
                  />
                  <input
                    type="text"
                    value={size.labelAr}
                    onChange={(e) => updateSizeOption(size.id, { labelAr: e.target.value })}
                    placeholder={t('admin.item.sizePlaceholderAr')}
                    dir="rtl"
                    className="flex-1 px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-xs"
                  />
                  <input
                    type="text"
                    value={size.price}
                    onChange={(e) => updateSizeOption(size.id, { price: e.target.value })}
                    placeholder={t('admin.item.pricePlaceholder')}
                    className="w-16 px-2 py-1 rounded border border-outline-variant focus:ring-1 focus:ring-primary outline-none text-xs font-bold text-secondary"
                  />
                  <button
                    onClick={() => removeSizeOption(size.id)}
                    className="p-1 text-error hover:bg-error/10 rounded transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button
                onClick={addSizeOption}
                className="w-full py-2 px-3 rounded-lg border border-dashed border-outline-variant text-outline hover:border-primary hover:text-primary transition-colors text-xs font-medium flex items-center justify-center gap-2"
              >
                <Plus size={14} />
                {t('admin.item.addSize')}
              </button>
            </div>
          </div>

          {/* Spicy Level */}
          <div>
            <label className="text-xs font-bold text-outline uppercase tracking-wider mb-2 block">{t('admin.item.spicy')}</label>
            <div className="flex gap-2">
              {[1, 2, 3].map((level) => (
                <button
                  key={level}
                  onClick={() => updateItem(categoryId, item.id, { spicyLevel: item.spicyLevel === level ? undefined : level })}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                    item.spicyLevel === level
                      ? 'bg-red-500 text-white'
                      : 'bg-surface-container text-outline border border-outline-variant hover:border-outline'
                  }`}
                >
                  {'🌶️'.repeat(level)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </Reorder.Item>
  );
};

export default AdminPanel;
