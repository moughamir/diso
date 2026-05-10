import React from 'react';

interface BilingualTextProps {
  ar: string;
  fr: string;
}

const BilingualText: React.FC<BilingualTextProps> = ({ ar, fr }) => (
  <div className="flex flex-col md:flex-row md:gap-4 text-sm">
    <div className="md:w-1/2 text-right dir-rtl font-medium mb-2 md:mb-0" dir="rtl" lang="ar">
      {ar}
    </div>
    <div className="md:w-1/2 text-left font-medium border-t md:border-t-0 md:border-l border-gray-300 md:pl-4 pt-2 md:pt-0" lang="fr">
      {fr}
    </div>
  </div>
);

export default BilingualText;
