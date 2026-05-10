import React from 'react';

interface DissolutionFooterProps {
  currentDate: string;
}

const DissolutionFooter: React.FC<DissolutionFooterProps> = ({ currentDate }) => (
  <footer className="bg-gray-50 p-4 text-center text-xs text-gray-500 print:bg-white print:border-t print:border-gray-200">
    <p>Document généré le {currentDate} | Anaqio Dissolution Protocol</p>
  </footer>
);

export default DissolutionFooter;
