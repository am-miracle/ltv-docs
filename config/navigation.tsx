import { sidebarNav } from './sidebar';

export interface PageNavigationItem {
  title: string;
  href: string;
  description?: string;
}

export interface PageNavigationConfig {
  previous?: PageNavigationItem;
  next?: PageNavigationItem;
}

// Flatten all pages from sidebar navigation
const getAllPages = (): PageNavigationItem[] => {
  const pages: PageNavigationItem[] = [];

  sidebarNav.forEach((section) => {
    if (section.pages) {
      section.pages.forEach((page) => {
        pages.push({
          title: page.title,
          href: page.href,
        });
      });
    }
  });

  return pages;
};

// Get navigation configuration for a specific page
export const getPageNavigation = (
  currentPath: string
): PageNavigationConfig => {
  const allPages = getAllPages();
  const currentIndex = allPages.findIndex((page) => page.href === currentPath);

  if (currentIndex === -1) {
    return {};
  }

  const config: PageNavigationConfig = {};

  // Set previous page
  if (currentIndex > 0) {
    config.previous = allPages[currentIndex - 1];
  }

  // Set next page
  if (currentIndex < allPages.length - 1) {
    config.next = allPages[currentIndex + 1];
  }

  return config;
};
