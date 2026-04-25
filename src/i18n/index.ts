import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ar: {
    translation: {
      admin: {
        title: 'محرر منيو سما',
        addCategory: 'إضافة قسم رئيسي',
        addSubcategory: 'إضافة قسم فرعي',
        addItem: 'إضافة طبق جديد',
        categoryTitleAr: 'اسم القسم (عربي)',
        categoryTitleDe: 'اسم القسم (ألماني)',
        itemNameAr: 'اسم الطبق (عربي)',
        itemNameDe: 'اسم الطبق (ألماني)',
        descAr: 'الوصف (عربي)',
        descDe: 'الوصف (ألماني)',
        price: 'السعر',
        visibility: 'الحالة',
        delete: 'حذف',
        print: 'تحميل المنيو (PDF)',
        preview: 'المعاينة المباشرة',
        tabs: {
          menu: 'قائمة الأطباق',
          images: 'الصور',
          brand: 'هوية المطعم',
          templates: 'قوالب سريعة'
        },
        images: {
          addNew: 'إضافة صورة جديدة',
          add: 'إضافة',
          gallery: 'معرض الصور',
          count: 'صورة',
          empty: 'لا توجد صور بعد. أضف صوراً لعرضها في المينو.',
          uploadHint: 'اضغط لرفع صورة من جهازك',
          or: 'أو',
          openVisualEditor: 'فتح المحرر البصري',
          dragAndDrop: 'سحب وإفلات',
          visualEditor: 'محرر الصور البصري',
          page: 'الصفحة',
          pagePreview: 'معاينة الصفحة',
          noImagesOnPage: 'لا توجد صور في هذه الصفحة',
          dragToMove: 'اسحب',
          dragDesc: 'لتحريك الصورة',
          dragCorner: 'اسحب الزاوية',
          resizeDesc: 'لتغيير الحجم',
          help: {
            title: 'كيفية استخدام الصور:',
            page: 'حدد رقم الصفحة التي تريد عرض الصورة فيها',
            position: 'X = المسافة من اليسار، Y = المسافة من الأعلى (بالنسبة %)',
            size: 'العرض = حجم الصورة، اترك الارتفاع فارغاً للحجم التلقائي',
            drag: 'اسحب الصور باستخدام الـ ☰ لإعادة ترتيبها'
          }
        },
        brand: {
          details: 'بيانات المطعم',
          social: 'وسائل التواصل',
          cover: 'صفحة الغلاف',
          enableCoverPage: 'تفعيل صفحة الغلاف',
          print: 'إعدادات الطباعة',
          name: 'اسم المطعم',
          tagline: 'الشعار اللفظي',
          address: 'العنوان',
          logo: 'شعار المطعم',
          logoHint: 'تغيير الشعار',
          socialMedia: 'وسائل التواصل الاجتماعي',
          printOptions: 'إعدادات الطباعة',
          pageSize: 'حجم الورق',
          printStyle: 'نمط الطباعة',
          margins: 'الهوامش',
          colorMode: 'وضع الألوان',
          typography: 'الخطوط والتنسيق',
          quality: 'جودة الصور',
          gallery: 'معرض الصور',
          qrCode: 'رمز الاستجابة السريعة (QR)',
          instagramPlaceholder: 'حساب الإنستغرام',
          facebookPlaceholder: 'صفحة الفيسبوك',
          tiktokPlaceholder: 'حساب تيك توك',
          whatsappPlaceholder: 'رقم الواتساب',
          websitePlaceholder: 'رابط الموقع الإلكتروني',
          phonePlaceholder: 'رقم الهاتف (Tel)',
          faxPlaceholder: 'رقم الفاكس (Fax)',
          addSections: 'إضافة أقسام منفردة',
          captionArPlaceholder: 'وصف الصورة (عربي)',
          captionDePlaceholder: 'وصف الصورة (ألماني)'
        },
        category: {
          iconEnabled: 'الأيقونة مفعلة',
          addIcon: 'إضافة أيقونة',
          page: 'الصفحة'
        },
        item: {
          addPhoto: 'إضافة صورة',
          changePhoto: 'تغيير الصورة',
          removePhoto: 'حذف الصورة',
          advanced: 'خيارات متقدمة',
          allergens: 'المسببات التحسسية',
          dietary: 'نوع الحمية',
          tags: 'الوسوم المميزة',
          spicy: 'مستوى الحدة',
          sizeOptions: 'خيارات الحجم والسعر',
          addSize: 'إضافة حجم إضافي',
          sizePlaceholderDe: 'الحجم (ألماني)',
          sizePlaceholderAr: 'الحجم (عربي)',
          pricePlaceholder: 'السعر'
        },
        common: {
          save: 'حفظ التغييرات',
          cancel: 'إلغاء',
          continue: 'استمرار',
          confirmDelete: 'هل أنت متأكد؟',
          confirmReplace: 'سيتم استبدال المنيو الحالي بقالب جديد. هل تريد الاستمرار؟',
          autofill: 'تعبئة منيو تجريبي كامل',
          savePdf: 'حفظ PDF',
          showMenu: 'عرض المنيو',
          adminPanel: 'لوحة التحكم'
        }
      }
    }
  },
  de: {
    translation: {
      admin: {
        title: 'Sama Menü Editor',
        addCategory: 'Hauptkategorie',
        addSubcategory: 'Unterkategorie',
        addItem: 'Neues Gericht',
        categoryTitleAr: 'Kategoriename (AR)',
        categoryTitleDe: 'Kategoriename (DE)',
        itemNameAr: 'Gerichtname (AR)',
        itemNameDe: 'Gerichtname (DE)',
        descAr: 'Beschreibung (AR)',
        descDe: 'Beschreibung (DE)',
        price: 'Preis',
        visibility: 'Sichtbarkeit',
        delete: 'Löschen',
        print: 'Menü speichern (PDF)',
        preview: 'Live-Vorschau',
        tabs: {
          menu: 'Speisekarte',
          images: 'Bilder',
          brand: 'Branding',
          templates: 'Vorlagen'
        },
        images: {
          addNew: 'Neues Bild hinzufügen',
          add: 'Hinzufügen',
          gallery: 'Bildergalerie',
          count: 'Bilder',
          empty: 'Noch keine Bilder. Fügen Sie Bilder hinzu, um sie im Menü anzuzeigen.',
          uploadHint: 'Klicken Sie, um ein Bild von Ihrem Gerät hochzuladen',
          or: 'oder',
          openVisualEditor: 'Visuellen Editor öffnen',
          dragAndDrop: 'Drag & Drop',
          visualEditor: 'Visueller Bildeditor',
          page: 'Seite',
          pagePreview: 'Seitenvorschau',
          noImagesOnPage: 'Keine Bilder auf dieser Seite',
          dragToMove: 'Ziehen',
          dragDesc: 'um das Bild zu verschieben',
          dragCorner: 'Ecke ziehen',
          resizeDesc: 'um die Größe zu ändern',
          help: {
            title: 'So verwenden Sie Bilder:',
            page: 'Wählen Sie die Seitenzahl, auf der das Bild angezeigt werden soll',
            position: 'X = Abstand von links, Y = Abstand von oben (in %)',
            size: 'Breite = Bildgröße, lassen Sie die Höhe leer für automatische Größe',
            drag: 'Ziehen Sie die Bilder mit ☰, um sie neu anzuordnen'
          }
        },
        brand: {
          details: 'Restaurant Details',
          social: 'Social Media',
          cover: 'Titelseite',
          enableCoverPage: 'Titelseite aktivieren',
          print: 'Druckoptionen',
          name: 'Restaurantname',
          tagline: 'Tagline',
          address: 'Adresse',
          logo: 'Logo',
          logoHint: 'Logo ändern',
          socialMedia: 'Social Media',
          printOptions: 'Druckoptionen',
          pageSize: 'Papierformat',
          printStyle: 'Druckstil',
          margins: 'Seitenränder',
          colorMode: 'Farbmodus',
          typography: 'Typografie & Stil',
          quality: 'Bildqualität',
          gallery: 'Bildergalerie',
          qrCode: 'QR-Code',
          instagramPlaceholder: 'Instagram Handle',
          facebookPlaceholder: 'Facebook Seite',
          tiktokPlaceholder: 'TikTok Handle',
          whatsappPlaceholder: 'WhatsApp Nummer',
          websitePlaceholder: 'Website URL',
          phonePlaceholder: 'Telefonnummer (Tel)',
          faxPlaceholder: 'Faxnummer (Fax)',
          addSections: 'Einzelne Abschnitte hinzufügen',
          captionArPlaceholder: 'Bildunterschrift (AR)',
          captionDePlaceholder: 'Bildunterschrift (DE)'
        },
        category: {
          iconEnabled: 'Icon aktiviert',
          addIcon: 'Icon hinzufügen',
          page: 'Seite'
        },
        item: {
          addPhoto: 'Foto hinzufügen',
          changePhoto: 'Foto ändern',
          removePhoto: 'Foto entfernen',
          advanced: 'Erweiterte Optionen',
          allergens: 'Allergene',
          dietary: 'Ernährung',
          tags: 'Tags',
          spicy: 'Schärfegrad',
          sizeOptions: 'Größenoptionen',
          addSize: 'Größe hinzufügen',
          sizePlaceholderDe: 'Größe (DE)',
          sizePlaceholderAr: 'Größe (AR)',
          pricePlaceholder: 'Preis'
        },
        common: {
          save: 'Speichern',
          cancel: 'Abbrechen',
          continue: 'Weiter',
          confirmDelete: 'Löschen bestätigen?',
          confirmReplace: 'Das Menü wird durch eine Vorlage ersetzt. Fortfahren?',
          autofill: 'Vollständiges Beispielmenü füllen',
          savePdf: 'PDF speichern',
          showMenu: 'Menü anzeigen',
          adminPanel: 'Admin-Bereich'
        }
      }
    }
  }
};

i18next
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar', // Default editor language
    fallbackLng: 'de',
    interpolation: {
      escapeValue: false,
    }
  });

export default i18next;
