# خطة تطوير أداة تصميم مينيو المطاعم للطباعة
# Restaurant Menu Design Tool - Development Plan

**الهدف:** أداة تصميم مينيو مطاعم عربية/ألمانية قابلة للتصدير كـ PDF للطباعة

**تاريخ البدء:** 25 أبريل 2026

---

## 📋 المرحلة 1 - الأهم للطباعة (Priority 1)

### ✅ 1.0 إضافة Cover Page (صفحة الغلاف)
**السبب:** صفحة احترافية أولى تحتوي على اسم المطعم، الشعار، ومعلومات التواصل

**المطلوب:**
- إضافة خيار `enableCoverPage` إلى BrandInfo
- تصميم صفحة غلاف احترافية تحتوي على:
  - شعار المطعم (Logo)
  - اسم المطعم (بالعربي والألماني)
  - الشعار النصي (Tagline)
  - معلومات التواصل:
    - العنوان (بالعربي والألماني)
    - رقم الهاتف
    - البريد الإلكتروني
    - الموقع الإلكتروني
  - ساعات العمل (اختياري)
  - روابط التواصل الاجتماعي (Instagram, Facebook, WhatsApp)
- دعم القوالب الثلاثة (Heritage, Modern, Rustic) للصفحة
- إضافة واجهة إعدادات Cover Page في AdminPanel
- عرض Cover Page كصفحة أولى في MenuPreview
- دعم الطباعة كصفحة منفصلة

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة enableCoverPage و workingHours
- `src/components/AdminPanel.tsx` - إضافة واجهة Cover Page Settings
- `src/components/MenuPreview.tsx` - إضافة CoverPage component
- `src/index.css` - تحديث CSS للطباعة

**الحالة:** ✅ Completed

---

### ✅ 1.1 إضافة Allergens (المسببات التحسسية)
**السبب:** إلزامي قانونياً في ألمانيا للامتثال

**المطلوب:**
- إضافة حقل `allergens: string[]` إلى `MenuItem`
- قائمة المسببات التحسسية:
  - Gluten (Gluten)
  - Milk (Milch)
  - Nuts (Nüsse)
  - Soy (Soja)
  - Eggs (Eier)
  - Fish (Fisch)
  - Shellfish (Schalentiere)
- عرض كأيقونات صغيرة بجانب كل صنف في المينو المطبوع
- إضافة واجهة لإدارة Allergens في AdminPanel

**الملفات المعدلة:**
- `src/store/menuStore.ts` - تحديث interfaces
- `src/components/AdminPanel.tsx` - إضافة واجهة Allergens
- `src/components/MenuPreview.tsx` - عرض Allergens في المينو

**الحالة:** ✅ Completed

---

### ✅ 1.2 إضافة Dietary Icons (أيقونات الحمية)
**السبب:** مهم للعملاء الذين يتبعون حميات خاصة

**المطلوب:**
- إضافة حقل `dietary: string[]` إلى `MenuItem`
- قائمة الأيقونات:
  - 🌱 Vegan
  - 🥗 Vegetarian
  - 🌾 Gluten-Free
  - 🥛 Dairy-Free
  - 🥩 Halal
- عرض كأيقونات بجانب كل صنف
- إضافة واجهة لإدارة Dietary في AdminPanel

**الملفات المعدلة:**
- `src/store/menuStore.ts` - تحديث interfaces
- `src/components/AdminPanel.tsx` - إضافة واجهة Dietary
- `src/components/MenuPreview.tsx` - عرض Dietary في المينو

**الحالة:** ✅ Completed

---

### ✅ 1.3 تحسين Print Options
**السبب:** إعطاء المستخدم خيارات أكثر للطباعة

**المطلوب:**
- خيارات أوراق مختلفة:
  - A4 (210 × 297 mm)
  - A3 (297 × 420 mm)
  - Letter (216 × 279 mm)
- خيارات الطباعة:
  - Booklet (طي)
  - Flyer
  - Single Page
- خيارات الهوامش (Margins):
  - Narrow
  - Normal
  - Wide
- دعم الطباعة بالألوان أو أبيض وأسود
- إضافة واجهة إعدادات الطباعة في AdminPanel

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة printSettings
- `src/components/AdminPanel.tsx` - إضافة واجهة Print Settings
- `src/components/MenuPreview.tsx` - تطبيق إعدادات الطباعة
- `src/index.css` - تحديث CSS للطباعة

**الحالة:** ✅ Completed

---

### ✅ 1.4 إضافة Subcategories (الأقسام الفرعية)
**السبب:** تنظيم أفضل للمينو الكبير (مثل المشروبات: كوكتيلات، بدون كحول)

**المطلوب:**
- إضافة `Subcategory` interface
- إضافة `subcategories?: Subcategory[]` إلى `Category`
- دوال إدارة الأقسام الفرعية في store
- واجهة إضافة/تعديل/حذف الأقسام الفرعية في AdminPanel
- عرض الأقسام الفرعية في MenuPreview مع عناوين منفصلة
- تحديث قالب المشروبات لاستخدام الأقسام الفرعية

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة Subcategory interface و دوال الإدارة
- `src/components/AdminPanel.tsx` - إضافة SubcategoryEditor و SubcategoryItemEditor
- `src/components/MenuPreview.tsx` - عرض الأقسام الفرعية في CategoryModule

**الحالة:** ✅ Completed

---

### ✅ 1.6 تصدير/استيراد JSON
**السبب:** حفظ واستعادة المينو بسهولة

**المطلوب:**
- دالة تصدير المينو إلى ملف JSON
- دالة استيراد المينو من ملف JSON
- واجهة أزرار التصدير والاستيراد في AdminPanel
- تضمين معلومات الإصدار وتاريخ التصدير

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة exportMenu و importMenu
- `src/components/AdminPanel.tsx` - إضافة أزرار التصدير والاستيراد

**الحالة:** ✅ Completed

---

### ✅ 1.8 خيارات الحجم والسعر
**السبب:** دعم أحجام مختلفة بأسعار مختلفة لكل صنف

**المطلوب:**
- إضافة `SizeOption` interface
- إضافة `sizeOptions?: SizeOption[]` إلى `MenuItem`
- واجهة إضافة/تعديل/حذف خيارات الحجم في AdminPanel
- عرض خيارات الحجم في MenuPreview

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة SizeOption interface و sizeOptions field
- `src/components/AdminPanel.tsx` - إضافة Size Options UI في ItemEditor
- `src/components/MenuPreview.tsx` - عرض خيارات الحجم في MenuItemRow

**الحالة:** ✅ Completed

---

### ✅ 1.10 إضافة QR Code
**السبب:** السماح للعملاء بمسح الكود للوصول للمينو الرقمي

**المطلوب:**
- إضافة `qrCode?: string` إلى `BrandInfo`
- واجهة إضافة رابط QR Code في AdminPanel
- عرض QR Code في MenuFooter

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة qrCode field
- `src/components/AdminPanel.tsx` - إضافة QR Code UI
- `src/components/MenuPreview.tsx` - عرض QR Code في MenuFooter

**الحالة:** ✅ Completed

---

### ✅ 1.12 تحسين القوالب
**السبب:** توفير المزيد من خيارات التصميم للمستخدمين

**المطلوب:**
- إضافة قوالب جديدة (Classic, Minimal)
- تحسين تخطيط القوالب الموجودة
- إضافة معاينة القوالب في AdminPanel

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة classic و minimal إلى templateId
- `src/components/AdminPanel.tsx` - تحديث اختيار القوالب
- `src/components/MenuPreview.tsx` - إضافة تصميم Classic و Minimal
- `src/index.css` - إضافة متغيرات CSS للقوالب الجديدة

**الحالة:** ✅ Completed

---

### ✅ 1.13 إضافة Badges/Tags
**السبب:** تمييز الأصناف المميزة

**المطلوب:**
- إضافة حقل `tags: string[]` إلى `MenuItem`
- أنواع الـ Tags:
  - 🌶️ Spicy Level (1-3)
  - ⭐ Best Seller
  - 🆕 New
  - 🏆 Chef's Special
- عرض كـ badges ملونة بجانب الصنف
- إضافة واجهة لإدارة Tags في AdminPanel

**الملفات المعدلة:**
- `src/store/menuStore.ts` - تحديث interfaces
- `src/components/AdminPanel.tsx` - إضافة واجهة Tags
- `src/components/MenuPreview.tsx` - عرض Tags في المينو

**الحالة:** ✅ Completed

---

## 📋 المرحلة 2 - تحسينات مهمة (Priority 2)

### ⏳ 2.1 إضافة Subcategories
**السبب:** تحسين تنظيم المينو (مثل الكوكتيلات داخل المشروبات)

**المطلوب:**
- إضافة `Subcategory` interface
- تحديث `Category` لدعم subcategories
- إضافة واجهة لإدارة Subcategories
- عرض Subcategories في المينو المطبوع

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة Subcategory interface
- `src/components/AdminPanel.tsx` - إضافة واجهة Subcategories
- `src/components/MenuPreview.tsx` - عرض Subcategories

**الحالة:** ✅ Completed

---

### ✅ 2.2 تحسين القوالب
**السبب:** المزيد من الخيارات للتصميم

**المطلوب:**
- إضافة قوالب جديدة:
  - Minimalist (بسيط)
  - Elegant (أنيق)
  - Bold (جريء)
  - Classic (كلاسيكي)
- تحسين القوالب الحالية
- إضافة معاينة للقوالب

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة قوالب جديدة
- `src/components/MenuPreview.tsx` - تحسين القوالب
- `src/components/AdminPanel.tsx` - تحسين معاينة القوالب

**الحالة:** ✅ Completed

---

### ✅ 2.3 تصدير/استيراد JSON
**السبب:** النسخ الاحتياطي ومشاركة المينيو

**المطلوب:**
- تصدير المينو كملف JSON
- استيراد المينيو من ملف JSON
- التحقق من صحة البيانات
- رسائل تأكيد قبل الاستيراد

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة دوال export/import
- `src/components/AdminPanel.tsx` - إضافة أزرار Export/Import

**الحالة:** ✅ Completed

---

### ✅ 2.4 إضافة خيارات الحجم والسعر
**السبب:** المطاعم تقدم أسعار بحجم مختلف

**المطلوب:**
- إضافة `priceVariants` إلى `MenuItem`
- دعم Small/Medium/Large
- عرض كـ S/M/L في المينو

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة SizeOption interface و sizeOptions field
- `src/components/AdminPanel.tsx` - إضافة Size Options UI
- `src/components/MenuPreview.tsx` - عرض خيارات الحجم

**الحالة:** ✅ Completed

---

## 📋 المرحلة 3 - تحسينات إضافية (Priority 3)

### ✅ 3.1 تحسين Typography
**المطلوب:**
- إضافة المزيد من الخطوط العربية:
  - IBM Plex Sans Arabic
  - Noto Naskh Arabic
- إضافة المزيد من الخطوط اللاتينية:
  - Lato
  - Merriweather
- تحديث اختيار الخطوط في AdminPanel

**الملفات المعدلة:**
- `index.html` - إضافة الخطوط الجديدة
- `src/components/AdminPanel.tsx` - تحديث قائمة الخطوط

**الحالة:** ✅ Completed

---

### ✅ 3.2 إضافة QR Code
**المطلوب:**
- إضافة حقل `qrCodeUrl` إلى BrandInfo
- توليد QR Code تلقائياً
- عرض QR Code في المينو المطبوع

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة qrCode field
- `src/components/AdminPanel.tsx` - إضافة QR Code UI
- `src/components/MenuPreview.tsx` - عرض QR Code

**الحالة:** ✅ Completed

---

### ✅ 3.3 تحسين إدارة الصور
**المطلوب:**
- ضغط الصور للطباعة
- خيارات جودة الصورة
- تحسين عرض الصور في المينو

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة imageQuality field
- `src/components/AdminPanel.tsx` - إضافة واجهة جودة الصور
- `src/components/MenuPreview.tsx` - تحسين عرض الصور

**الحالة:** ✅ Completed

---

### ✅ 3.4 إضافة Spicy Level Indicator
**المطلوب:**
- عرض 🔥🔥🔥 بجانب الأصناف الحارة
- إضافة مستويات الحدة (1-3)

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة spicyLevel
- `src/components/AdminPanel.tsx` - إضافة واجهة Spicy Level
- `src/components/MenuPreview.tsx` - عرض Spicy Level

**الحالة:** ✅ Completed

---

### ✅ 3.5 إضافة Image Gallery (معرض الصور)
**المطلوب:**
- تخطيط جديد: 3 أعمدة للأقسام + قسم للصور
- مساحة إبداعية للصور على الجانب
- إضافة صور من روابط URLs
- دعم captions بالعربي والألماني
- تحريك يدوي (drag and drop) لترتيب الصور
- عرض المعرض في المينو المطبوع

**الملفات المعدلة:**
- `src/store/menuStore.ts` - إضافة GalleryImage interface و دوال الإدارة
- `src/components/AdminPanel.tsx` - إضافة واجهة Image Gallery مع drag and drop
- `src/components/MenuPreview.tsx` - تحديث التخطيط إلى 3 أعمدة + معرض صور

**الحالة:** ✅ Completed

---

## 📊 تقدم العمل

| المهمة | الحالة | التاريخ |
|--------|--------|--------|
| إضافة Cover Page | ✅ Completed | 25 أبريل 2026 |
| إضافة Allergens | ✅ Completed | 25 أبريل 2026 |
| إضافة Dietary Icons | ✅ Completed | 25 أبريل 2026 |
| تحسين Print Options | ✅ Completed | 25 أبريل 2026 |
| إضافة Badges/Tags | ✅ Completed | 25 أبريل 2026 |
| إضافة Spicy Level Indicator | ✅ Completed | 25 أبريل 2026 |
| إضافة Subcategories | ✅ Completed | 25 أبريل 2026 |
| تحسين القوالب | ✅ Completed | 25 أبريل 2026 |
| تصدير/استيراد JSON | ✅ Completed | 25 أبريل 2026 |
| إضافة خيارات الحجم والسعر | ✅ Completed | 25 أبريل 2026 |
| تحسين Typography | ✅ Completed | 25 أبريل 2026 |
| إضافة QR Code | ✅ Completed | 25 أبريل 2026 |
| تحسين إدارة الصور | ✅ Completed | 25 أبريل 2026 |

---

## 📝 ملاحظات مهمة

### للطباعة:
- **الامتثال القانوني الألماني** - Allergens إلزامي
- **جودة الطباعة** - الصور يجب أن تكون عالية الجودة (300 DPI)
- **حجم الخط** - يجب أن يكون مقروءاً (min 10pt للنصوص)
- **التباين** - ألوان واضحة للطباعة
- **المساحات البيضاء** - مهمة للتصميم الجيد

### للكود:
- الحفاظ على بنية الكود النظيفة
- استخدام TypeScript للأنواع
- التوثيق الجيد للدوال
- اختبار كل ميزة قبل إضافتها

---

## 🚀 البدء بالتنفيذ

**أولوية البدء:** 1.1 إضافة Allergens

**السبب:** الأهم للامتثال القانوني في ألمانيا
