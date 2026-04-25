import type { FC } from 'react';
import MenuPreview from './MenuPreview';

const PrintableMenu: FC = () => {
  return (
    <div className="print-root">
      <MenuPreview />
    </div>
  );
};

export default PrintableMenu;
