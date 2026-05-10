import React from 'react';

interface PartyCardProps {
  role: string;
  name: string;
  details: string;
  frName: string;
  frDetails: string;
}

const PartyCard: React.FC<PartyCardProps> = ({ role, name, details, frName, frDetails }) => (
  <div className="bg-white border border-gray-200 p-4 rounded shadow-sm text-center print:border-gray-400">
    <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{role}</div>
    <div className="font-bold text-lg mb-1">{name}</div>
    <div className="text-xs text-gray-600 mb-2">{details}</div>
    <div className="text-xs text-gray-400 italic border-t border-dashed pt-2 mt-2">{frName} - {frDetails}</div>
  </div>
);

export default PartyCard;
