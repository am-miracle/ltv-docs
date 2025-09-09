'use client';

import { useEffect } from 'react';
import { useTheme } from 'next-themes';

export default function DynamicFavicon() {
  const { theme, resolvedTheme } = useTheme();

  useEffect(() => {
    const updateFavicon = () => {
      const currentTheme = resolvedTheme || theme || 'light';
      const faviconPath =
        currentTheme === 'dark'
          ? '/logos/short-logo-white.svg'
          : '/logos/short-logo-black.svg';

      // Remove existing favicon links
      const existingLinks = document.querySelectorAll('link[rel*="icon"]');
      existingLinks.forEach((link) => link.remove());

      // Create new favicon link
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/svg+xml';
      link.href = faviconPath;

      // Add to document head
      document.head.appendChild(link);
    };

    // Update favicon when theme changes
    updateFavicon();
  }, [theme, resolvedTheme]);

  return null; // This component doesn't render anything
}
