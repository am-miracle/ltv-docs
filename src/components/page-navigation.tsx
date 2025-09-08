'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';

interface PageNavigationItem {
  title: string;
  href: string;
  description?: string;
}

interface PageNavigationProps {
  previous?: PageNavigationItem;
  next?: PageNavigationItem;
}

const PageNavigation: React.FC<PageNavigationProps> = ({ previous, next }) => {
  if (!previous && !next) {
    return null;
  }

  return (
    <nav className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700 xl:mr-60">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Previous Page */}
        {previous && (
          <Link
            href={previous.href}
            className="group flex-1 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <ChevronLeft className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  Previous
                </div>
                <div className="font-medium text-gray-900 dark:text-gray-100 group-hover:text-primary transition-colors">
                  {previous.title}
                </div>
                {previous.description && (
                  <div className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                    {previous.description}
                  </div>
                )}
              </div>
            </div>
          </Link>
        )}

        {/* Next Page */}
        {next && (
          <Link
            href={next.href}
            className="group flex-1 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-start gap-3">
              <div className="flex-1 min-w-0 text-right">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  Next
                </div>
                <div className="font-medium text-gray-900 dark:text-gray-100 group-hover:text-primary transition-colors">
                  {next.title}
                </div>
                {next.description && (
                  <div className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                    {next.description}
                  </div>
                )}
              </div>
              <div className="flex-shrink-0 mt-1">
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors" />
              </div>
            </div>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default PageNavigation;
