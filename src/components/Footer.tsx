import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface FooterProps {
  onOpenDiscovery?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDiscovery }) => {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#1d4c6a] text-white py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
        <p className="text-xs text-blue-200">
          © 2026 Data Bench Inc. All rights reserved.
        </p>
        <span className="hidden sm:inline text-blue-300/40 text-xs">·</span>
        <a
          href="/dicovery"
          onClick={(e) => {
            if (onOpenDiscovery) {
              e.preventDefault();
              onOpenDiscovery();
            }
          }}
          className="text-xs text-blue-200/80 hover:text-white transition-colors"
        >
          Book a Discovery Call
        </a>
      </div>
    </footer>
  );
};
