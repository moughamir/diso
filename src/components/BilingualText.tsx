import React from 'react';

export interface BilingualTextProps {
  ar: string;
  fr: string;
  inline?: boolean;
}

const BilingualText: React.FC<BilingualTextProps> = ({ ar, fr, inline = false }) => (
  <div className={inline ? "" : "flex flex-col md:flex-row md:gap-4 text-sm"}>
    <div className={inline ? "ml-2" : "md:w-1/2 text-right dir-rtl font-medium mb-2 md:mb-0"} dir="rtl" lang="ar">
      {ar}
    </div>
    <div className={inline ? "text-gray-500 italic" : "md:w-1/2 text-left font-medium border-t md:border-t-0 md:border-l border-gray-300 md:pl-4 pt-2 md:pt-0"} lang="fr">
      {fr}
    </div>
  </div>
);

export default BilingualText;
