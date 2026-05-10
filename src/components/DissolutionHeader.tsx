import React from 'react';
import { H1 } from "./Typography";

interface DissolutionHeaderProps {
  projectTitleAr: string;
  projectTitleFr: string;
  projectName: string;
}

const DissolutionHeader: React.FC<DissolutionHeaderProps> = ({ projectTitleAr, projectTitleFr, projectName }) => (
  <header className="bg-slate-900 text-white p-8 text-center print:bg-white print:text-black print:border-b-4 print:border-black">
    <H1 dir="rtl" text={projectTitleAr} />
    <H1 text={projectTitleFr} />
    <div dir="rtl" lang="ar" className="inline-block bg-white/10 print:bg-gray-200 px-4 py-1 rounded text-sm print:border print:border-black">
      {projectName}
    </div>
  </header>
);

export default DissolutionHeader;
