import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SizeOption {
  id: string;
  labelAr: string;
  labelDe: string;
  price: string;
}

export interface MenuItem {
  id: string;
  nameAr: string;
  nameDe: string;
  descriptionAr: string;
  descriptionDe: string;
  price: string;
  image?: string;
  isVisible: boolean;
  allergens?: string[];
  dietary?: string[];
  tags?: string[];
  spicyLevel?: number;
  sizeOptions?: SizeOption[];
}

export interface Subcategory {
  id: string;
  titleAr: string;
  titleDe: string;
  items: MenuItem[];
  isVisible: boolean;
}

export interface Category {
  id: string;
  titleAr: string;
  titleDe: string;
  items: MenuItem[];
  subcategories?: Subcategory[];
  isVisible: boolean;
  icon?: string | boolean;
  page?: number;
}

export interface PrintOptions {
  pageSize: 'A4' | 'A3' | 'Letter';
  printStyle: 'single' | 'booklet' | 'flyer';
  margins: 'narrow' | 'normal' | 'wide';
  colorMode: 'color' | 'grayscale';
}

export interface BrandInfo {
  name: string;
  nameAr: string;
  taglineAr: string;
  taglineDe: string;
  addressDe: string;
  addressAr: string;
  phone: string;
  instagram: string;
  facebook: string;
  logo?: string;
  fontDe: string;
  fontAr: string;
  templateId: 'heritage' | 'modern' | 'rustic';
  tiktok?: string;
  whatsapp?: string;
  website?: string;
  twitter?: string;
  youtube?: string;
  email?: string;
  enableCoverPage?: boolean;
  workingHoursAr?: string;
  workingHoursDe?: string;
  printOptions?: PrintOptions;
  qrCode?: string;
  imageQuality?: 'low' | 'medium' | 'high';
  galleryImages?: GalleryImage[];
  // detailed address fields
  street?: string;
  streetAr?: string;
  postalCode?: string;
  buildingNo?: string;
  buildingNoAr?: string;
  floor?: string;
  floorAr?: string;
  district?: string;
  districtAr?: string;
  city?: string;
  cityAr?: string;
  country?: string;
  region?: string;
  fax?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  captionAr?: string;
  captionDe?: string;
  position: number;
  // Per-page positioning (percentages 0-100)
  page?: number;
  x?: number;      // left position %
  y?: number;      // top position %
  width?: number;  // width %
  height?: number; // height % (auto if not set)
}

export const ALLERGENS = [
  { id: 'gluten', labelAr: 'غلوتين', labelDe: 'Gluten', icon: '🌾' },
  { id: 'milk', labelAr: 'حليب', labelDe: 'Milch', icon: '🥛' },
  { id: 'nuts', labelAr: 'مكسرات', labelDe: 'Nüsse', icon: '🥜' },
  { id: 'soy', labelAr: 'صويا', labelDe: 'Soja', icon: '🫘' },
  { id: 'eggs', labelAr: 'بيض', labelDe: 'Eier', icon: '🥚' },
  { id: 'fish', labelAr: 'سمك', labelDe: 'Fisch', icon: '🐟' },
  { id: 'shellfish', labelAr: 'محار', labelDe: 'Schalentiere', icon: '🦐' },
] as const;

export const DIETARY_OPTIONS = [
  { id: 'vegan', labelAr: 'نباتي', labelDe: 'Vegan', icon: '🌱' },
  { id: 'vegetarian', labelAr: 'نباتي (بيض/حليب)', labelDe: 'Vegetarisch', icon: '🥗' },
  { id: 'gluten-free', labelAr: 'خالي من الغلوتين', labelDe: 'Glutenfrei', icon: '🌾' },
  { id: 'dairy-free', labelAr: 'خالي من الألبان', labelDe: 'Laktosefrei', icon: '🥛' },
  { id: 'halal', labelAr: 'حلال', labelDe: 'Halal', icon: '🥩' },
] as const;

export const TAGS = [
  { id: 'best-seller', labelAr: 'الأكثر مبيعاً', labelDe: 'Bestseller', icon: '⭐', color: 'bg-yellow-500' },
  { id: 'new', labelAr: 'جديد', labelDe: 'Neu', icon: '🆕', color: 'bg-green-500' },
  { id: 'chefs-special', labelAr: 'تخصص الشيف', labelDe: 'Chefs Spezial', icon: '👨‍🍳', color: 'bg-blue-500' },
] as const;

export const PREDEFINED_TEMPLATES: Category[] = [
  {
    id: 'temp-breakfast',
    titleAr: 'الفطور العربي',
    titleDe: 'Arabisches Frühstück',
    isVisible: true,
    page: 1,
    icon: true,
    items: [
      { id: 'b1', nameAr: 'فتة بالسمنة', nameDe: 'Fatteh mit Butterschmalz', descriptionAr: 'حمص، خبز مقلي، لبن، ثوم، سمنة', descriptionDe: 'Kichererbsen, frittiertes Brot, Joghurt, Knoblauch, Butterschmalz', price: '8,50 €', isVisible: true },
      { id: 'b2', nameAr: 'فول مدمس', nameDe: 'Foul Medames', descriptionAr: 'فول مدمس بالزيت والليمون والثوم', descriptionDe: 'Ackerbohnen mit Olivenöl, Zitrone und Knoblauch', price: '7,50 €', isVisible: true },
      { id: 'b3', nameAr: 'صحن فطور مشكل', nameDe: 'Gemischter Frühstücksteller', descriptionAr: 'لبنة، زيتون، حلاوة، واجبان', descriptionDe: 'Labneh, Oliven, Halawa und Käsesorten', price: '12,00 €', isVisible: true },
      { id: 'b4', nameAr: 'مقلوبة بيض', nameDe: 'Eier Maklouba', descriptionAr: 'بيض مقلي مع الخضار', descriptionDe: 'Gebratene Eier mit Gemüse', price: '9,50 €', isVisible: true },
      { id: 'b5', nameAr: 'لبنة بالزيتون', nameDe: 'Labneh mit Oliven', descriptionAr: 'لبنة مع زيتون وزيت زيتون', descriptionDe: 'Labneh mit Oliven und Olivenöl', price: '6,00 €', isVisible: true },
      { id: 'b6', nameAr: 'شكشوكة', nameDe: 'Shakshuka', descriptionAr: 'بيض مع طماطم وفليفلة وبصل', descriptionDe: 'Eier mit Tomaten, Paprika und Zwiebeln', price: '8,90 €', isVisible: true },
      { id: 'b7', nameAr: 'حمص باللحمة', nameDe: 'Hummus mit Fleisch', descriptionAr: 'حمص مهروس مع قطع اللحم المقلي', descriptionDe: 'Hummus mit gebratenen Fleischstücken', price: '10,50 €', isVisible: true },
      { id: 'b8', nameAr: 'مسبحة', nameDe: 'Msabbaha', descriptionAr: 'حمص حب مع طحينة وثوم', descriptionDe: 'Kichererbsen mit Tahini und Knoblauch', price: '7,00 €', isVisible: true },
    ]
  },
  {
    id: 'temp-vorspeisen',
    titleAr: 'المقبلات',
    titleDe: 'Vorspeisen',
    isVisible: true,
    page: 1,
    icon: true,
    items: [
      { id: 'v1', nameAr: 'حمص', nameDe: 'Hummus', descriptionAr: 'مهروس الحمص مع الطحينة', descriptionDe: 'Kichererbsenpüree mit Sesamsoße', price: '6,00 €', isVisible: true },
      { id: 'v2', nameAr: 'متبل باذنجان', nameDe: 'Mutabbal', descriptionAr: 'باذنجان مشوي مع الطحينة', descriptionDe: 'Gebratene Auberginen mit Tahini', price: '6,50 €', isVisible: true },
      { id: 'v3', nameAr: 'فلافل', nameDe: 'Falafel (6 Stück)', descriptionAr: 'أقراص الفلافل المقلية', descriptionDe: 'Frittierte Kichererbsenbällchen', price: '5,50 €', isVisible: true },
      { id: 'v4', nameAr: 'بابا غنوج', nameDe: 'Baba Ghanoush', descriptionAr: 'باذنجان مشوي مع الفليفلة والطماطم', descriptionDe: 'Gebratene Auberginen mit Paprika und Tomaten', price: '6,50 €', isVisible: true },
      { id: 'v5', nameAr: 'محمر', nameDe: 'Muhammara', descriptionAr: 'فليفلة حمراء مع الجوز والرمان', descriptionDe: 'Rote Paprika mit Walnüssen und Granatapfel', price: '7,00 €', isVisible: true },
      { id: 'v6', nameAr: 'كبة مقلية', nameDe: 'Kibbeh Frittiert', descriptionAr: 'كبة برغل باللحم المفروم مقلية', descriptionDe: 'Frittierte Kibbeh mit Hackfleisch', price: '8,50 €', isVisible: true },
      { id: 'v7', nameAr: 'ورق عنب بالزيت', nameDe: 'Weinblätter in Öl', descriptionAr: 'ورق عنب محشي بالأرز', descriptionDe: 'Gefüllte Weinblätter mit Reis', price: '7,50 €', isVisible: true },
      { id: 'v8', nameAr: 'بطاطا حرة', nameDe: 'Batata Harra', descriptionAr: 'مكعبات بطاطا حارة مع الكزبرة', descriptionDe: 'Scharfe Kartoffelwürfel mit Koriander', price: '6,50 €', isVisible: true },
      { id: 'v9', nameAr: 'سمبوسك جبنة', nameDe: 'Sambousek Käse', descriptionAr: 'عجينة محشية بالجبنة', descriptionDe: 'Teigtaschen mit Käsefüllung', price: '6,00 €', isVisible: true },
      { id: 'v10', nameAr: 'سمبوسك لحمة', nameDe: 'Sambousek Fleisch', descriptionAr: 'عجينة محشية باللحمة', descriptionDe: 'Teigtaschen mit Fleischfüllung', price: '6,50 €', isVisible: true },
      { id: 'v11', nameAr: 'صحن مقبلات مشكل', nameDe: 'Gemischter Vorspeisenteller', descriptionAr: 'تشكيلة من 5 مقبلات', descriptionDe: 'Verschiedene 5 Vorspeisen', price: '18,00 €', isVisible: true },
    ]
  },
  {
    id: 'temp-salate',
    titleAr: 'السلطات',
    titleDe: 'Salate',
    isVisible: true,
    page: 1,
    icon: true,
    items: [
      { id: 'sa1', nameAr: 'تبولة', nameDe: 'Tabbouleh', descriptionAr: 'بقدونس مع برغل وبندورة', descriptionDe: 'Petersiliensalat mit Bulgur und Tomaten', price: '6,50 €', isVisible: true },
      { id: 'sa2', nameAr: 'فتوش', nameDe: 'Fattoush', descriptionAr: 'سلطة مشكلة مع خبز محمص', descriptionDe: 'Gemischter Salat mit geröstetem Brot', price: '6,50 €', isVisible: true },
      { id: 'sa3', nameAr: 'سلطة شيف', nameDe: 'Chef Salat', descriptionAr: 'سلطة مشكلة مع الدجاج والجبنة', descriptionDe: 'Gemischter Salat mit Hähnchen und Käse', price: '12,90 €', isVisible: true },
      { id: 'sa4', nameAr: 'سلطة فلافل', nameDe: 'Falafel Salat', descriptionAr: 'سلطة مع فلافل', descriptionDe: 'Salat mit Falafel', price: '11,90 €', isVisible: true },
      { id: 'sa5', nameAr: 'سلطة فيتنس', nameDe: 'Fitness Salat', descriptionAr: 'سلطة صحية مع الدجاج المشوي', descriptionDe: 'Gesunder Salat mit gegrilltem Hähnchen', price: '14,90 €', isVisible: true },
      { id: 'sa6', nameAr: 'سلطة جرجير', nameDe: 'Rucola Salat', descriptionAr: 'جرجير مع رمان وجوز', descriptionDe: 'Rucola mit Granatapfel und Walnüssen', price: '7,50 €', isVisible: true },
      { id: 'sa7', nameAr: 'كول سلو', nameDe: 'Coleslaw Salat', descriptionAr: 'سلطة الملفوف بالمايونيز', descriptionDe: 'Krautsalat mit Mayonnaise', price: '5,50 €', isVisible: true },
    ]
  },
  {
    id: 'temp-shawarma',
    titleAr: 'الشاورما',
    titleDe: 'Schawarma',
    isVisible: true,
    page: 2,
    icon: true,
    items: [
      { id: 'sh1', nameAr: 'صحن شاورما دجاج', nameDe: 'Schawarma Teller (Hähnchen)', descriptionAr: 'مع بطاطا وثوم وسلطة', descriptionDe: 'Mit Pommes, Knoblauchsoße und Salat', price: '12,50 €', isVisible: true },
      { id: 'sh2', nameAr: 'صحن شاورما لحم', nameDe: 'Schawarma Teller (Lamm)', descriptionAr: 'مع بطاطا وثوم وسلطة', descriptionDe: 'Mit Pommes, Knoblauchsoße und Salat', price: '14,50 €', isVisible: true },
      { id: 'sh3', nameAr: 'ساندويش شاورما دجاج', nameDe: 'Schawarma Sandwich (Hähnchen)', descriptionAr: 'دجاج مع كريم الثوم والمخلل', descriptionDe: 'Hähnchen mit Knoblauchcreme und Essiggurken', price: '7,00 €', isVisible: true },
      { id: 'sh4', nameAr: 'ساندويش شاورما لحم', nameDe: 'Schawarma Sandwich (Lamm)', descriptionAr: 'لحم مع صلصة السمسم والمخلل', descriptionDe: 'Lamm mit Sesamsoße und Essiggurken', price: '8,00 €', isVisible: true },
      { id: 'sh5', nameAr: 'شاورما عربي دجاج', nameDe: 'Arabische Schawarma (Hähnchen)', descriptionAr: 'شاورما مقطعة مع بطاطا وثوم ومخلل', descriptionDe: 'Geschnittene Schawarma mit Pommes, Knoblauch und Pickles', price: '14,90 €', isVisible: true },
      { id: 'sh6', nameAr: 'شاورما عربي لحم', nameDe: 'Arabische Schawarma (Lamm)', descriptionAr: 'شاورما مقطعة مع بطاطا وطحينة ومخلل', descriptionDe: 'Geschnittene Schawarma mit Pommes, Tahini und Pickles', price: '16,90 €', isVisible: true },
      { id: 'sh7', nameAr: 'شاورما كلاسيك مشكل', nameDe: 'Schawarma Classic Mix', descriptionAr: 'شاورما دجاج ولحم مع إضافات', descriptionDe: 'Hähnchen- und Lammschawarma mit Beilagen', price: '18,50 €', isVisible: true },
    ]
  },
  {
    id: 'temp-sandwiches',
    titleAr: 'السندويش',
    titleDe: 'Sandwiches',
    isVisible: true,
    page: 2,
    icon: true,
    items: [
      { id: 'sw1', nameAr: 'ساندويش فلافل', nameDe: 'Falafel Sandwich', descriptionAr: 'فلافل مع سلطة وخلطة الفليفلة', descriptionDe: 'Falafel mit Salat und Paprikasoße', price: '6,50 €', isVisible: true },
      { id: 'sw2', nameAr: 'ساندويش كباب', nameDe: 'Kebab Sandwich', descriptionAr: 'كباب مع حمص وسلطة', descriptionDe: 'Kebab mit Hummus und Salat', price: '9,90 €', isVisible: true },
      { id: 'sw3', nameAr: 'ساندويش شيش طاووق', nameDe: 'Shish Tavuk Sandwich', descriptionAr: 'شيش طاووق مع بقدونس وسلطة', descriptionDe: 'Shish Tavuk mit Petersilie und Salat', price: '8,90 €', isVisible: true },
      { id: 'sw4', nameAr: 'ساندويش خضار', nameDe: 'Veggie Sandwich', descriptionAr: 'خضار مشكلة مع جبنة ولبنة', descriptionDe: 'Gemischtes Gemüse mit Käse und Labneh', price: '7,50 €', isVisible: true },
      { id: 'sw5', nameAr: 'ساندويش كريسبي كلاسيك', nameDe: 'Crispy Sandwich Classic', descriptionAr: 'دجاج مقري مع سلطة وكول سلو', descriptionDe: 'Frittierte Hähnchenstreifen mit Salat und Coleslaw', price: '9,50 €', isVisible: true },
      { id: 'sw6', nameAr: 'ساندويش كريسبي زنجر', nameDe: 'Crispy Sandwich Zinger', descriptionAr: 'دجاج مقري حار مع سلطة وكول سلو', descriptionDe: 'Scharfe frittierte Hähnchenstreifen mit Salat und Coleslaw', price: '9,90 €', isVisible: true },
      { id: 'sw7', nameAr: 'ساندويش فاهيتا دجاج', nameDe: 'Fajita Sandwich', descriptionAr: 'دجاج مع فليفلة وبصل وجبنة', descriptionDe: 'Hähnchen mit Paprika, Zwiebeln und Käse', price: '9,50 €', isVisible: true },
      { id: 'sw8', nameAr: 'ساندويش كفتة بالجبنة', nameDe: 'Kofta mit Käse Sandwich', descriptionAr: 'كفتة مشوية مع موزاريلا', descriptionDe: 'Gegrillte Kofta mit Mozzarella', price: '10,50 €', isVisible: true },
    ]
  },
  {
    id: 'temp-main-dishes',
    titleAr: 'الأطباق الرئيسية',
    titleDe: 'Hauptgerichte',
    isVisible: true,
    page: 2,
    icon: true,
    items: [
      { id: 'md1', nameAr: 'منسف أردني', nameDe: 'Mansaf Jordanisch', descriptionAr: 'أرز بالجميد مع لحم الضأن والسمنة', descriptionDe: 'Reis mit Joghurtsoße, Lammfleisch und Butterschmalz', price: '22,00 €', isVisible: true },
      { id: 'md2', nameAr: 'مقلوبة دجاج', nameDe: 'Hähnchen Maklouba', descriptionAr: 'أرز مع الدجاج والبندورة والباذنجان', descriptionDe: 'Reis mit Hähnchen, Tomaten und Auberginen', price: '17,50 €', isVisible: true },
      { id: 'md3', nameAr: 'مقلوبة لحم', nameDe: 'Lamm Maklouba', descriptionAr: 'أرز مع اللحم والبندورة والباذنجان', descriptionDe: 'Reis mit Lammfleisch, Tomaten und Auberginen', price: '19,50 €', isVisible: true },
      { id: 'md4', nameAr: 'محاشي كوسا', nameDe: 'Gefüllte Zucchini', descriptionAr: 'كوسا محشية بالأرز واللحم', descriptionDe: 'Gefüllte Zucchini mit Reis und Hackfleisch', price: '16,00 €', isVisible: true },
      { id: 'md5', nameAr: 'محاشي ورق عنب', nameDe: 'Gefüllte Weinblätter', descriptionAr: 'ورق عنب محشي بالأرز واللحم', descriptionDe: 'Gefüllte Weinblätter mit Reis und Hackfleisch', price: '15,00 €', isVisible: true },
      { id: 'md6', nameAr: 'أرز باللحم (اوزي)', nameDe: 'Ouzi Fleisch', descriptionAr: 'أرز مع قطع اللحم والمكسرات', descriptionDe: 'Reis mit Fleischstücken und Nüssen', price: '18,50 €', isVisible: true },
      { id: 'md7', nameAr: 'برياني دجاج', nameDe: 'Hähnchen Biryani', descriptionAr: 'أرز بهارات هندي مع الدجاج', descriptionDe: 'Indisch gewürzter Reis mit Hähnchen', price: '16,50 €', isVisible: true },
      { id: 'md8', nameAr: 'كبسة سعودية', nameDe: 'Saudi Kabsa', descriptionAr: 'أرز طويل الحبة مع دجاج متبل', descriptionDe: 'Langkornreis mit mariniertem Hähnchen', price: '17,00 €', isVisible: true },
      { id: 'md9', nameAr: 'كباب هندي بالصينية', nameDe: 'Kebab Hindi', descriptionAr: 'كباب مطهو مع صلصة الطماطم والبصل', descriptionDe: 'Kebab in Tomaten-Zwiebel-Soße', price: '15,50 €', isVisible: true },
    ]
  },
  {
    id: 'temp-grill',
    titleAr: 'المشويات',
    titleDe: 'Grillgerichte',
    isVisible: true,
    page: 3,
    icon: true,
    items: [
      { id: 'gr1', nameAr: 'مشوي مشكل (3 أسياخ)', nameDe: 'Gemischter Grillteller', descriptionAr: 'كباب، شيش طاووق، شقف غنم', descriptionDe: 'Kebab, Schisch Taouk, Lammfleischspieß', price: '19,50 €', isVisible: true },
      { id: 'gr2', nameAr: 'كباب حلبي', nameDe: 'Kebab Halabi', descriptionAr: 'لحم مفروم مشوي عالفحم', descriptionDe: 'Gegrilltes Hackfleisch auf Holzkohle', price: '15,50 €', isVisible: true },
      { id: 'gr3', nameAr: 'شيش طاووق', nameDe: 'Schisch Taouk', descriptionAr: 'قطع دجاج متبلة ومشويه', descriptionDe: 'Marinierte Hähnchenbruststücke', price: '14,50 €', isVisible: true },
      { id: 'gr4', nameAr: 'ريش غنم', nameDe: 'Lammkotelett', descriptionAr: 'ريش غنم مشوي', descriptionDe: 'Gegrillte Lammkoteletts', price: '18,50 €', isVisible: true },
      { id: 'gr5', nameAr: 'كباب باذنجان', nameDe: 'Auberginen Kebab', descriptionAr: 'كباب مع قطع الباذنجان المشوي', descriptionDe: 'Kebab mit gegrillten Auberginenstücken', price: '16,50 €', isVisible: true },
      { id: 'gr6', nameAr: 'عرايس باللحمة', nameDe: 'Arayes Fleisch', descriptionAr: 'خبز محشي باللحم المفروم مشوي', descriptionDe: 'Gegrilltes Brot gefüllt mit Hackfleisch', price: '12,50 €', isVisible: true },
      { id: 'gr7', nameAr: 'نصف فروج مشوي', nameDe: 'Halbes Grillhähnchen', descriptionAr: 'مشوي على الفحم مع الثوم', descriptionDe: 'Auf Holzkohle gegrillt mit Knoblauch', price: '11,50 €', isVisible: true },
      { id: 'gr8', nameAr: 'مشوي عائلي (كيلو)', nameDe: 'Familien-Grillplatte (1kg)', descriptionAr: 'تشكيلة مشويات منوعة', descriptionDe: 'Gemischte Grillplatte nach Wahl', price: '45,00 €', isVisible: true },
    ]
  },
  {
    id: 'temp-fried-chicken',
    titleAr: 'الدجاج المقلي',
    titleDe: 'Fried Chicken',
    isVisible: true,
    page: 3,
    icon: true,
    items: [
      { id: 'fc1', nameAr: 'وجبة كريسبي (4 قطع)', nameDe: 'Crispy Menü (4 Stk.)', descriptionAr: 'قطع دجاج مقرمشة مع بطاطا وصوص', descriptionDe: 'Knusprige Hähnchenteile mit Pommes und Soße', price: '14,90 €', isVisible: true },
      { id: 'fc2', nameAr: 'وجبة زنجر حار', nameDe: 'Zinger Menü (Scharf)', descriptionAr: 'دجاج مقرمش حار مع بطاطا', descriptionDe: 'Scharfes knuspriges Hähnchen mit Pommes', price: '15,50 €', isVisible: true },
      { id: 'fc3', nameAr: 'وجبة أجنحة (8 قطع)', nameDe: 'Wings Menü (8 Stk.)', descriptionAr: 'أجنحة دجاج مقرمشة مع إضافات', descriptionDe: 'Knusprige Hähnchenflügel mit Beilagen', price: '13,90 €', isVisible: true },
      { id: 'fc4', nameAr: 'دلو عائلي (12 قطعة)', nameDe: 'Family Bucket (12 Stk.)', descriptionAr: 'تشكيلة دجاج مقلي للعائلة', descriptionDe: 'Verschiedene Hähnchenteile für die Familie', price: '32,00 €', isVisible: true },
      { id: 'fc5', nameAr: 'ناجتس (6 قطع)', nameDe: 'Chicken Nuggets (6 Stk.)', descriptionAr: 'قطع دجاج مقلية للأطفال', descriptionDe: 'Frittierte Hähnchennuggets', price: '7,50 €', isVisible: true },
      { id: 'fc6', nameAr: 'برجر دجاج مقرمش', nameDe: 'Crispy Chicken Burger', descriptionAr: 'برجر دجاج مع الجبنة والسلطة', descriptionDe: 'Hähnchenburger mit Käse und Salat', price: '10,50 €', isVisible: true },
    ]
  },
  {
    id: 'temp-pizza',
    titleAr: 'البيتزا',
    titleDe: 'Pizza',
    isVisible: true,
    page: 3,
    icon: true,
    items: [
      { id: 'p1', nameAr: 'بيتزا مارغريتا', nameDe: 'Pizza Margherita', descriptionAr: 'جبنة موزاريلا وصلصة طماطم', descriptionDe: 'Mozzarella und Tomatensauce', price: '8,50 €', isVisible: true },
      { id: 'p2', nameAr: 'بيتزا خضار', nameDe: 'Pizza Vegetaria', descriptionAr: 'فطر، فليفلة، زيتون، بصل', descriptionDe: 'Pilze, Paprika, Oliven, Zwiebeln', price: '10,50 €', isVisible: true },
      { id: 'p3', nameAr: 'بيتزا دجاج', nameDe: 'Pizza Hähnchen', descriptionAr: 'دجاج مع الفليفلة والبصل', descriptionDe: 'Hähnchen mit Paprika und Zwiebeln', price: '12,50 €', isVisible: true },
      { id: 'p4', nameAr: 'بيتزا شاورما', nameDe: 'Pizza Schawarma', descriptionAr: 'شاورما دجاج مع صلصة بيضاء', descriptionDe: 'Hähnchen-Schawarma mit weißer Soße', price: '13,50 €', isVisible: true },
      { id: 'p5', nameAr: 'بيتزا سلامي', nameDe: 'Pizza Salami', descriptionAr: 'صلصة طماطم مع سلامي حلال', descriptionDe: 'Tomatensauce mit Halal-Salami', price: '11,50 €', isVisible: true },
      { id: 'p6', nameAr: 'بيتزا تونة', nameDe: 'Pizza Thunfisch', descriptionAr: 'تونة مع بصل وزيتون', descriptionDe: 'Thunfisch mit Zwiebeln und Oliven', price: '12,00 €', isVisible: true },
    ]
  },
  {
    id: 'temp-desserts',
    titleAr: 'الحلويات',
    titleDe: 'Desserts',
    isVisible: true,
    page: 4,
    icon: true,
    items: [
      { id: 'de1', nameAr: 'كنافة نابلسية', nameDe: 'Kunafa Nabulsi', descriptionAr: 'كنافة ساخنة بالجبنة', descriptionDe: 'Warmer Käsepudding mit Sirup', price: '6,50 €', isVisible: true },
      { id: 'de2', nameAr: 'صحن بقلاوة مشكل', nameDe: 'Gemischter Baklawa Teller', descriptionAr: 'تشكيلة بقلاوة بالفستق', descriptionDe: 'Verschiedene Sorten Baklawa', price: '5,50 €', isVisible: true },
      { id: 'de3', nameAr: 'موس الشوكولاتة', nameDe: 'Schokoladenmousse', descriptionAr: 'موس الشوكولاتة الغنية', descriptionDe: 'Reiche Schokoladenmousse', price: '7,50 €', isVisible: true },
      { id: 'de4', nameAr: 'تيراميسو', nameDe: 'Tiramisu', descriptionAr: 'تيراميسو إيطالي أصلي', descriptionDe: 'Original Italienisches Tiramisu', price: '7,50 €', isVisible: true },
      { id: 'de5', nameAr: 'حلاوة بالجبنة', nameDe: 'Halawet el Jibn', descriptionAr: 'لفائف الجبن الحلو بالقشطة', descriptionDe: 'Süße Käserollen mit Sahnefüllung', price: '7,00 €', isVisible: true },
      { id: 'de6', nameAr: 'أم علي', nameDe: 'Om Ali', descriptionAr: 'حلوى مصرية بالحليب والمكسرات', descriptionDe: 'Ägyptischer Milchpudding mit Nüssen', price: '6,00 €', isVisible: true },
      { id: 'de7', nameAr: 'رز بلبن', nameDe: 'Milchreis', descriptionAr: 'أرز بالحليب مع الفستق', descriptionDe: 'Milchreis mit Pistazien', price: '4,50 €', isVisible: true },
    ]
  },
  {
    id: 'temp-drinks',
    titleAr: 'المشروبات والأراجيل',
    titleDe: 'Getränke & Shisha',
    isVisible: true,
    page: 4,
    icon: true,
    items: [
      { id: 'd1', nameAr: 'عيران طازج', nameDe: 'Frischer Ayran', descriptionAr: 'لبن عيران بارد', descriptionDe: 'Kaltes Joghurtgetränk', price: '2,50 €', isVisible: true },
      { id: 'd2', nameAr: 'عصير برتقال طازج', nameDe: 'Frischer Orangensaft', descriptionAr: 'عصير طبيعي ١٠٠٪', descriptionDe: '100% Natürlicher Saft', price: '4,50 €', isVisible: true },
      { id: 'd3', nameAr: 'شاي عربي', nameDe: 'Arabischer Tee', descriptionAr: 'شاي بالنعناع', descriptionDe: 'Tee mit Minze', price: '2,00 €', isVisible: true },
      { id: 'd4', nameAr: 'قهوة عربية', nameDe: 'Arabischer Kaffee', descriptionAr: 'قهوة بالهيل', descriptionDe: 'Kaffee mit Kardamom', price: '3,00 €', isVisible: true },
      { id: 'd5', nameAr: 'عصير ليمون ونعناع', nameDe: 'Zitrone-Minze Saft', descriptionAr: 'عصير ليمون طازج مع النعناع', descriptionDe: 'Frischer Zitronensaft mit Minze', price: '4,50 €', isVisible: true },
      { id: 'd6', nameAr: 'كوكا كولا', nameDe: 'Coca Cola', descriptionAr: '٣٣٠ مل', descriptionDe: '0,33l', price: '3,00 €', isVisible: true },
      { id: 'd7', nameAr: 'ماء معدني', nameDe: 'Mineralwasser', descriptionAr: '٢٥٠ مل / ٧٥٠ مل', descriptionDe: '0,25l / 0,75l', price: '2,50 €', isVisible: true },
    ],
    subcategories: [
      {
        id: 'sub-cocktails',
        titleAr: 'الكوكتيلات الطازجة',
        titleDe: 'Frische Cocktails',
        isVisible: true,
        items: [
          { id: 'c1', nameAr: 'موهيتو كلاسيك', nameDe: 'Mojito Classic', descriptionAr: 'نعناع، ليمون، صودا', descriptionDe: 'Minze, Zitrone, Soda', price: '8,50 €', isVisible: true },
          { id: 'c2', nameAr: 'بينا كولادا', nameDe: 'Piña Colada', descriptionAr: 'أناناس، جوز هند', descriptionDe: 'Ananas, Kokosnuss', price: '9,00 €', isVisible: true },
          { id: 'c3', nameAr: 'موهيتو فراولة', nameDe: 'Erdbeer-Mojito', descriptionAr: 'فراولة طازجة مع النعناع', descriptionDe: 'Frische Erdbeeren mit Minze', price: '9,50 €', isVisible: true },
          { id: 'c4', nameAr: 'سان رايز', nameDe: 'Sunrise Mocktail', descriptionAr: 'برتقال، رمان', descriptionDe: 'Orange, Grenadine', price: '7,50 €', isVisible: true },
          { id: 'c5', nameAr: 'بلو لاغون', nameDe: 'Blue Lagoon', descriptionAr: 'ليمون، صودا، بلو كوراكاو', descriptionDe: 'Zitrone, Soda, Blue Curacao', price: '8,00 €', isVisible: true },
        ]
      },
      {
        id: 'sub-shisha',
        titleAr: 'الأراجيل (شيشة)',
        titleDe: 'Shisha (Hookah)',
        isVisible: true,
        items: [
          { id: 's1', nameAr: 'أرجيلة تفاحتين', nameDe: 'Shisha Doppelapfel', descriptionAr: 'نكهة الفاخر الأصلية', descriptionDe: 'Al Fakher Original Aroma', price: '12,00 €', isVisible: true },
          { id: 's2', nameAr: 'أرجيلة نعناع', nameDe: 'Shisha Minze', descriptionAr: 'نكهة منعشة', descriptionDe: 'Erfrischendes Aroma', price: '12,00 €', isVisible: true },
          { id: 's3', nameAr: 'أرجيلة ليمون ونعناع', nameDe: 'Shisha Zitrone-Minze', descriptionAr: 'مزيج الليمون والنعناع', descriptionDe: 'Zitrone-Minze Mix', price: '13,00 €', isVisible: true },
          { id: 's4', nameAr: 'أرجيلة بلو بيري', nameDe: 'Shisha Blueberry', descriptionAr: 'نكهة التوت البري', descriptionDe: 'Blaubeer-Aroma', price: '14,00 €', isVisible: true },
          { id: 's5', nameAr: 'أرجيلة علكة ونعناع', nameDe: 'Shisha Kaugummi-Minze', descriptionAr: 'نكهة العلكة المنعشة', descriptionDe: 'Kaugummi-Minze Aroma', price: '13,00 €', isVisible: true },
          { id: 's6', nameAr: 'رأس إضافي', nameDe: 'Zusätzlicher Kopf', descriptionAr: 'تغيير الرأس بنفس النكهة', descriptionDe: 'Kopfwechsel gleiches Aroma', price: '8,00 €', isVisible: true },
        ]
      }
    ]
  },
  {
    id: 'temp-kids-menu',
    titleAr: 'أطباق الأطفال',
    titleDe: 'Kinder Menü',
    isVisible: true,
    page: 4,
    icon: true,
    items: [
      { id: 'k1', nameAr: 'ناجتس الدجاج', nameDe: 'Chicken Nuggets Menü', descriptionAr: '6 قطع مع بطاطا وعصير', descriptionDe: '6 Nuggets mit Pommes und Saft', price: '9,90 €', isVisible: true },
      { id: 'k2', nameAr: 'ساندويش صغير', nameDe: 'Kids Mini Sandwich', descriptionAr: 'شاورما أو فلافل صغيرة', descriptionDe: 'Mini Schawarma oder Falafel', price: '7,50 €', isVisible: true },
      { id: 'k3', nameAr: 'صحن مكرونة', nameDe: 'Kids Pasta', descriptionAr: 'مكرونة بصلصة الطماطم', descriptionDe: 'Pasta mit Tomatensoße', price: '8,50 €', isVisible: true },
    ]
  }
];


interface MenuStore {
  brand: BrandInfo;
  categories: Category[];
  updateBrand: (updates: Partial<BrandInfo>) => void;
  addCategory: () => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  removeCategory: (id: string) => void;
  reorderCategories: (categories: Category[]) => void;
  addSubcategory: (categoryId: string) => void;
  updateSubcategory: (categoryId: string, subcategoryId: string, updates: Partial<Subcategory>) => void;
  removeSubcategory: (categoryId: string, subcategoryId: string) => void;
  addItem: (categoryId: string) => void;
  addItemToSubcategory: (categoryId: string, subcategoryId: string) => void;
  updateItem: (categoryId: string, itemId: string, updates: Partial<MenuItem>) => void;
  addGalleryImage: (url: string) => void;
  updateGalleryImage: (id: string, updates: Partial<GalleryImage>) => void;
  removeGalleryImage: (id: string) => void;
  reorderGalleryImages: (images: GalleryImage[]) => void;
  updateItemInSubcategory: (categoryId: string, subcategoryId: string, itemId: string, updates: Partial<MenuItem>) => void;
  removeItem: (categoryId: string, itemId: string) => void;
  removeItemFromSubcategory: (categoryId: string, subcategoryId: string, itemId: string) => void;
  reorderItems: (categoryId: string, items: MenuItem[]) => void;
  addFromTemplate: (templateId: string) => void;
  populateFullMenu: () => void;
  exportMenu: () => string;
  importMenu: (jsonData: string) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

export const useMenuStore = create<MenuStore>()(
  persist(
    (set): MenuStore => ({
      brand: {
        name: 'SAMA RESTAURANT',
        nameAr: 'مطعم سما',
        taglineAr: 'المطبخ العربي والأصالة',
        taglineDe: 'ARABISCHE KÜCHE & SPEZIALITÄTEN',
        addressDe: 'Musterstraße 123, 12345 Berlin',
        addressAr: 'شارع رقم 123، 12345 برلين',
        street: 'Musterstraße',
        streetAr: 'شارع النصر',
        buildingNo: '123',
        buildingNoAr: '١٢٣',
        district: 'Mitte',
        districtAr: 'الوسط',
        cityAr: 'برلين',
        city: 'Berlin',
        country: 'Deutschland',
        region: 'Berlin',
        phone: '+49 30 1234567',
        fax: '',
        instagram: 'sama_restaurant',
        facebook: 'sama.berlin',
        logo: '',
        fontDe: 'Inter',
        fontAr: 'Cairo',
        templateId: 'heritage' as 'heritage' | 'modern' | 'rustic',
        floor: '',
        floorAr: '',
        tiktok: '',
        whatsapp: '',
        website: '',
        twitter: '',
        youtube: '',
        email: '',
        enableCoverPage: true,
        workingHoursAr: 'يومياً من 11:00 صباحاً حتى 11:00 مساءً',
        workingHoursDe: 'Täglich von 11:00 bis 23:00 Uhr',
        printOptions: {
          pageSize: 'A3' as 'A4' | 'A3' | 'Letter',
          printStyle: 'single' as 'single' | 'booklet' | 'flyer',
          margins: 'normal' as 'normal' | 'narrow' | 'wide',
          colorMode: 'color' as 'color' | 'grayscale',
        },
        qrCode: '',
        imageQuality: 'high' as 'low' | 'medium' | 'high',
        galleryImages: [],
      },
      categories: [],
      updateBrand: (updates) => set((state) => ({ brand: { ...state.brand, ...updates } })),
      addGalleryImage: (url: string) => set((state) => {
        const newImage: GalleryImage = {
          id: generateId(),
          url,
          position: (state.brand.galleryImages?.length || 0),
        };
        return { brand: { ...state.brand, galleryImages: [...(state.brand.galleryImages || []), newImage] } };
      }),
      updateGalleryImage: (id: string, updates: Partial<GalleryImage>) => set((state) => ({
        brand: {
          ...state.brand,
          galleryImages: (state.brand.galleryImages || []).map(img =>
            img.id === id ? { ...img, ...updates } : img
          ),
        },
      })),
      removeGalleryImage: (id: string) => set((state) => ({
        brand: {
          ...state.brand,
          galleryImages: (state.brand.galleryImages || []).filter(img => img.id !== id),
        },
      })),
      reorderGalleryImages: (images: GalleryImage[]) => set((state) => ({
        brand: { ...state.brand, galleryImages: images },
      })),
      addCategory: () => set((state) => ({
        categories: [...state.categories, {
          id: generateId(),
          titleAr: 'تصنيف جديد',
          titleDe: 'Neue Kategorie',
          items: [],
          subcategories: [],
          isVisible: true,
          icon: true,
          page: 1
        }]
      })),
      removeCategory: (categoryId) => set((state) => ({
        categories: state.categories.filter(c => c.id !== categoryId)
      })),
      updateCategory: (categoryId, updates) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? { ...c, ...updates } : c)
      })),
      addSubcategory: (categoryId) => set((state) => {
        const category = state.categories.find(c => c.id === categoryId);
        if (!category) return state;
        return {
          categories: state.categories.map(c => c.id === categoryId ? {
            ...c,
            subcategories: [...(c.subcategories || []), {
              id: generateId(),
              titleAr: 'قسم فرعي جديد',
              titleDe: 'Neue Unterkategorie',
              items: [],
              isVisible: true,
            }]
          } : c)
        };
      }),
      removeSubcategory: (categoryId, subcategoryId) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? {
          ...c,
          subcategories: (c.subcategories || []).filter(s => s.id !== subcategoryId)
        } : c)
      })),
      updateSubcategory: (categoryId, subcategoryId, updates) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? {
          ...c,
          subcategories: (c.subcategories || []).map(s => s.id === subcategoryId ? { ...s, ...updates } : s)
        } : c)
      })),
      addItem: (categoryId) => set((state) => {
        const category = state.categories.find(c => c.id === categoryId);
        if (!category) return state;
        return {
          categories: state.categories.map(c => c.id === categoryId ? {
            ...c,
            items: [...c.items, {
              id: generateId(),
              nameAr: 'صنف جديد',
              nameDe: 'Neuer Artikel',
              descriptionAr: 'وصف الصنف',
              descriptionDe: 'Artikelbeschreibung',
              price: '0,00 €',
              isVisible: true,
            }]
          } : c)
        };
      }),
      addItemToSubcategory: (categoryId, subcategoryId) => set((state) => {
        const category = state.categories.find(c => c.id === categoryId);
        if (!category) return state;
        const subcategory = category.subcategories?.find(s => s.id === subcategoryId);
        if (!subcategory) return state;
        return {
          categories: state.categories.map(c => c.id === categoryId ? {
            ...c,
            subcategories: (c.subcategories || []).map(s => s.id === subcategoryId ? {
              ...s,
              items: [...s.items, {
                id: generateId(),
                nameAr: 'صنف جديد',
                nameDe: 'Neuer Artikel',
                descriptionAr: 'وصف الصنف',
                descriptionDe: 'Artikelbeschreibung',
                price: '0,00 €',
                isVisible: true,
              }]
            } : s)
          } : c)
        };
      }),
      removeItem: (categoryId, itemId) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? {
          ...c,
          items: c.items.filter(i => i.id !== itemId)
        } : c)
      })),
      removeItemFromSubcategory: (categoryId, subcategoryId, itemId) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? {
          ...c,
          subcategories: (c.subcategories || []).map(s => s.id === subcategoryId ? {
            ...s,
            items: s.items.filter(i => i.id !== itemId)
          } : s)
        } : c)
      })),
      updateItem: (categoryId, itemId, updates) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? {
          ...c,
          items: c.items.map(i => i.id === itemId ? { ...i, ...updates } : i)
        } : c)
      })),
      updateItemInSubcategory: (categoryId, subcategoryId, itemId, updates) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? {
          ...c,
          subcategories: (c.subcategories || []).map(s => s.id === subcategoryId ? {
            ...s,
            items: s.items.map(i => i.id === itemId ? { ...i, ...updates } : i)
          } : s)
        } : c)
      })),
      reorderItems: (categoryId, newOrder) => set((state) => ({
        categories: state.categories.map(c => c.id === categoryId ? {
          ...c,
          items: newOrder
        } : c)
      })),
      reorderCategories: (newOrder) => set({ categories: newOrder }),
      exportMenu: () => {
        const state = useMenuStore.getState();
        return JSON.stringify({
          brand: state.brand,
          categories: state.categories,
          exportedAt: new Date().toISOString(),
          version: '1.0',
        }, null, 2);
      },
      importMenu: (jsonData) => {
        try {
          const data = JSON.parse(jsonData);
          if (data.brand && data.categories) {
            set({
              brand: {
                ...data.brand,
                templateId: (data.brand.templateId as any) || 'heritage',
                printOptions: data.brand.printOptions || {
                  pageSize: 'A4',
                  printStyle: 'single',
                  margins: 'normal',
                  colorMode: 'color',
                },
              } as BrandInfo,
              categories: data.categories as Category[],
            });
          }
        } catch (error) {
          console.error('Failed to import menu:', error);
        }
      },
      addFromTemplate: (templateId) => set((state) => {
        const template = PREDEFINED_TEMPLATES.find((t) => t.id === templateId);
        if (!template) return state;
        return {
          categories: [...state.categories, { 
            ...template, 
            id: generateId(),
            items: template.items.map(i => ({ ...i, id: generateId() }))
          }]
        };
      }),
      populateFullMenu: () => {
        console.log('Action: populateFullMenu triggered');
        set((state) => {
          const newCategories = PREDEFINED_TEMPLATES.map(t => ({
            ...t,
            id: generateId(),
            items: (t.items || []).map(i => ({ ...i, id: generateId() })),
            subcategories: (t.subcategories || []).map(s => ({
              ...s,
              id: generateId(),
              items: (s.items || []).map(si => ({ ...si, id: generateId() }))
            }))
          }));
          console.log('Action: Generated', newCategories.length, 'categories');
          return { ...state, categories: newCategories };
        });
      },
    }),
    { name: 'sama-menu-storage' }
  )
);
