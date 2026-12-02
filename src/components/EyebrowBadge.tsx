import React from 'react';
import { Sparkles } from 'lucide-react';

interface EyebrowBadgeProps {
  label: string;
}

export const EyebrowBadge: React.FC<EyebrowBadgeProps> = ({ label }) => {
  return (
    <span className="eyebrow-pill mb-5">
      <Sparkles className="w-3.5 h-3.5 text-[#F59E71]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
