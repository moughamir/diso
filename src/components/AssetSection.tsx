import React from 'react';
import BilingualText from './BilingualText';
import { H3 } from "./Typography";

interface AssetSectionProps {
  type: 'amber' | 'blue';
  titleAr: string;
  titleFr: string;
  assets: { ar: string; fr: string; }[];
  disclaimerAr: string;
  disclaimerFr: string;
}

const AssetSection: React.FC<AssetSectionProps> = ({ type, titleAr, titleFr, assets, disclaimerAr, disclaimerFr }) => {
  const bgColorClass = type === 'amber' ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-200';

  return (
    <div className={`${bgColorClass} border p-4 rounded mb-6 print:border-black print:bg-white`}>
      <H3 ar={titleAr} fr={titleFr} />
      <ul className="space-y-2 list-disc pl-5">
        {assets.map((asset, index) => (
          <li key={index}><BilingualText ar={asset.ar} fr={asset.fr} /></li>
        ))}
      </ul>
      <p className="mt-3 text-gray-700 italic border-t border-amber-200 pt-2 print:border-gray-300">
        <BilingualText ar={disclaimerAr} fr={disclaimerFr} />
      </p>
    </div>
  );
};

export default AssetSection;
