'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { getPageNavigation } from '../../config/navigation';
import PageNavigation from './page-navigation';

interface PageWrapperProps {
  children: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  const pathname = usePathname();
  const navigation = getPageNavigation(pathname);

  return (
    <div className="min-h-screen">
      <article className="prose prose-gray dark:prose-invert max-w-none">
        {children}
      </article>
      <PageNavigation {...navigation} />
    </div>
  );
};

export default PageWrapper;
