import React from 'react';

export interface SignatureBlockProps {
  role: string;
  name: string;
  label: string;
}

const SignatureBlock: React.FC<SignatureBlockProps> = ({ role, name, label }) => (
  <div className="flex-1 text-center print:text-center">
    <div className="border-b-2 border-dashed border-gray-400 h-16 mb-2"></div>
    <p className="font-bold text-sm text-gray-700 mb-1">{role}</p>
    <p className="text-xs text-gray-600 mb-4">{name}</p>
    <div className="h-8"></div>
    <p className="text-sm font-medium">{label}</p>
    <p className="text-xs text-gray-500 mt-1">التاريخ / Date: ________________</p>
  </div>
);

export default SignatureBlock;
