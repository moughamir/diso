import React from 'react';
import BilingualText from './BilingualText';

interface BilingualListItemProps {
  ar: string;
  fr: string;
}

const BilingualListItem: React.FC<BilingualListItemProps> = ({ ar, fr }) => (
  <li className="bg-gray-50 p-3 rounded print:border print:border-gray-300 print:bg-white">
    <BilingualText ar={ar} fr={fr} />
  </li>
);

export default BilingualListItem;
