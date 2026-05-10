import React from 'react';

interface BilingualParagraphProps {
  ar: string;
  fr: string;
  className?: string;
}

const BilingualParagraph: React.FC<BilingualParagraphProps> = ({ ar, fr, className }) => (
  <p className={`mb-4 text-gray-700 font-medium ${className || ''}`}>
    <span dir="rtl" lang="ar">{ar}</span> / <span dir="ltr" lang="fr">{fr}</span>
  </p>
);

export default BilingualParagraph;
