import React from 'react';

export interface SectionProps {
  titleAr: string;
  titleFr: string;
  number: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ titleAr, titleFr, number, children }) => (
  <section className="mb-10 last:mb-0">
    <h2 className="text-lg font-bold text-slate-800 border-b-2 border-slate-200 pb-2 mb-6 print:text-black print:border-black">
      <span dir="rtl">{number} {titleAr}</span>
      <span dir="ltr">{number} {titleFr}</span>
    </h2>
    <div className="space-y-4">{children}</div>
  </section>
);

export default Section;
