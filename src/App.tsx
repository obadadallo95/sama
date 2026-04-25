import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AdminPanel from './components/AdminPanel';
import MenuPreview from './components/MenuPreview';
import { Printer, Eye, Settings2 } from 'lucide-react';
import './i18n/index';

function App() {
  const { i18n, t: translate } = useTranslation();
  const t = translate || ((key: string) => key);
  const [showAdmin, setShowAdmin] = useState(true);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ar' ? 'de' : 'ar');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex h-screen overflow-hidden bg-surface">

      {/* ── Floating action buttons (hidden when printing) ── */}
      <div className="no-print fixed bottom-6 left-6 z-50 flex gap-2">
        <button
          onClick={() => setShowAdmin(!showAdmin)}
          title={showAdmin ? t('common.showMenu') : t('common.adminPanel')}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          {showAdmin ? <Eye size={22} /> : <Settings2 size={22} />}
        </button>
        <button
          onClick={handlePrint}
          title={t('common.savePdf')}
          className="flex h-12 items-center gap-2 px-4 rounded-full bg-[#81000a] text-white shadow-lg font-bold text-sm transition-transform hover:scale-105 active:scale-95"
        >
          <Printer size={18} />
          <span>{t('common.savePdf')}</span>
        </button>
        <button
          onClick={toggleLanguage}
          className="flex h-12 px-4 items-center justify-center rounded-full bg-tertiary text-white shadow-lg font-bold transition-transform hover:scale-105"
        >
          {i18n.language.toUpperCase()}
        </button>
      </div>

      {/* ── Admin Panel (hidden when printing) ── */}
      <div
        className={`no-print h-full border-r border-outline-variant bg-white transition-all duration-300 ease-in-out ${
          showAdmin ? 'w-full lg:w-1/3 flex-shrink-0' : 'w-0 overflow-hidden border-none'
        }`}
      >
        <AdminPanel />
      </div>

      {/* ── Live Preview (the only thing that prints) ── */}
      <div
        id="menu-preview-area"
        className="flex-1 h-full overflow-auto bg-surface-dim p-4 lg:p-8 print:p-0 print:bg-white"
      >
        <div className="mx-auto w-full print:w-full print:m-0">
          <MenuPreview />
        </div>
      </div>

    </div>
  );
}

export default App;
