'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { RiMenu2Fill } from '@remixicon/react';

interface TocItem {
  id: string;
  title: string;
  level: number;
}

interface TocProps {
  doc: {
    title: string;
    slug: string;
  };
}

const Toc: React.FC<TocProps> = ({ doc }) => {
  const pathname = usePathname();
  const [tocItems, setTocItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState('');

  // Generate slug from text
  const generateSlug = (text: string): string => {
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .trim();
  };

  // Extract headings from the page
  useEffect(() => {
    const extractHeadings = () => {
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      const items: TocItem[] = [];

      headings.forEach((heading) => {
        const text = heading.textContent || '';
        const level = parseInt(heading.tagName.charAt(1));
        const id = heading.id || generateSlug(text);

        // Set the id on the heading element if it doesn't have one
        if (!heading.id) {
          heading.id = id;
        }

        items.push({
          id,
          title: text,
          level,
        });
      });

      setTocItems(items);
    };

    // Wait for content to be rendered
    const timer = setTimeout(extractHeadings, 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Track active heading based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      let current = '';

      headings.forEach((heading) => {
        const rect = heading.getBoundingClientRect();
        if (rect.top <= 100) {
          current = heading.id;
        }
      });

      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, [tocItems]);

  if (tocItems.length === 0) {
    return null;
  }

  return (
    <aside className="fixed right-0 hidden xl:block w-64 p-6 top-16 overflow-y-auto">
      <div className="top-0 pb-2">
        <h2 className="flex flex-1 gap-2 item-center font-semibold text-[var(--color)]">
          <RiMenu2Fill size={19} />
          On this page
        </h2>
      </div>
      <nav className="mt-4 border-l pl-4">
        <ul className="space-y-2">
          {tocItems.map((item, index) => {
            const isActive = activeId === item.id;
            const indentClass = item.level > 2 ? 'ml-4' : '';

            return (
              <li key={index} className={`group ${indentClass}`}>
                <Link
                  href={`#${item.id}`}
                  className={`transition-colors block py-1 text-xs ${
                    isActive
                      ? 'text-primary font-bold'
                      : 'text-gray-700 dark:text-gray-200 font-normal hover:text-primary'
                  }`}
                >
                  {item.title.replace(/#$/, '')}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Toc;
