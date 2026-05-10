import React from 'react';
import { H3 } from './Typography';

export interface BilingualTitleProps {
  number: string;
  ar: string;
  fr: string;
}

const BilingualTitle: React.FC<BilingualTitleProps> = ({ number, ar, fr }) => (
  <H3 ar={`${number} ${ar}`} fr={`${number} ${fr}`} />
);

export default BilingualTitle;