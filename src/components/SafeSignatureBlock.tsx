import React from 'react';

export interface SafeSignatureBlockProps {
  role: string;
  name: string;
}

const SafeSignatureBlock: React.FC<SafeSignatureBlockProps> = ({ role, name }) => (
  <div className="flex-1 text-center print:text-center">
    <div className="border-b-2 border-dashed border-gray-400 h-12 mb-2"></div>
    <p className="font-bold text-[11px] text-gray-800 mb-0.5">{role}</p>
    <p className="text-[10px] text-gray-600 mb-3">{name}</p>
    <p className="text-[10px] font-medium">التوقيع / Signature</p>
    <p className="text-[9px] text-gray-500 mt-1">التاريخ / Date: ________________</p>
  </div>
);

export default SafeSignatureBlock;

export const SafeSignaturesSection = () => (
  <section className="section mb-4">
    <h3 className="font-bold text-base text-slate-900 border-b border-gray-300 pb-2 mb-3">
      6. اعتماد واعتمادية / Engagement et Reconnaissance
    </h3>
    <div className="flex flex-col md:flex-row justify-between gap-8 mt-8 pt-6 border-t-2 border-slate-800">
      <SafeSignatureBlock
        role="الطرف الأول / Première Partie"
        name="أمل أيت أوخراز / AIT OUKHARAZ Amal"
      />
      <SafeSignatureBlock
        role="الطرف الثاني / Deuxième Partie"
        name="محمد مغامر / MOUGHAMIR Mohamed"
      />
    </div>
  </section>
);