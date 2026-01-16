import React from 'react';
import { GlassButton } from './GlassButton';

export const SocialLink = ({
  href,
  label,
  icon,
}: { 
  href: string; 
  label: string; 
  icon?: string 
}) => {
  return (
    <GlassButton href={href} ariaLabel={label}>
      <span className="flex items-center space-x-2">
        <span className="text-2xl">{icon || '🔗'}</span>
        <span className="font-semibold text-white">{label}</span>
      </span>
    </GlassButton>
  );
};