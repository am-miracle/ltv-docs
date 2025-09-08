// src/app/doc/layout.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { allDocs } from 'contentlayer/generated';
import SearchDialog from '@/components/search-dialog';
import { sidebarNav } from 'config/sidebar';
import Image from 'next/image';
import {
  SidebarProvider,
  SidebarLayout,
  MainContent,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenuItem,
  SidebarTrigger,
  SidebarHeaderLogo,
  SidebarHeaderTitle,
  UserAvatar,
  NestedLink,
} from '@/components/sidebar';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { RiGithubFill } from '@remixicon/react';
import Header from '@/components/header';
import { ModeToggle } from '@/components/mode-toggle';
import { Button } from '@/components/button';
import { useIsMobile } from '@/hooks/use-mobile';
import PageWrapper from '@/components/page-wrapper';

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Destructure sidebarNav from configDocs
  const router = useRouter();
  const isMobile = useIsMobile();
  return (
    <SidebarLayout>
      {/* Left Sidebar Provider */}
      <SidebarProvider
        defaultOpen={isMobile ? false : true}
        defaultSide="left"
        defaultMaxWidth={310}
        showIconsOnCollapse={true}
      >
        <Sidebar>
          <SidebarHeader>
            <Link href={'/'} className="flex flex-1 gap-3 items-center">
              <Image
                alt="LTV Finance Logo"
                className="h-8 w-auto dark:hidden"
                width={120}
                height={32}
                src="/logos/short-logo-black.svg"
              />
              <Image
                alt="LTV Finance Logo"
                className="h-8 w-auto dark:block hidden"
                width={120}
                height={32}
                src="/logos/short-logo-white.svg"
              />
            </Link>
          </SidebarHeader>
          <SidebarContent>
            {sidebarNav.map((section) => (
              <SidebarMenuItem
                isCollapsable={section.pages && section.pages.length > 0}
                key={section.title}
                label={section.title}
                href={section.href || undefined}
                defaultOpen={section.defaultOpen}
              >
                {section.pages?.map((page) => (
                  <NestedLink key={page.href} href={page.href} icon={page.icon}>
                    {page.title}
                  </NestedLink>
                ))}
              </SidebarMenuItem>
            ))}
          </SidebarContent>

          <SidebarFooter>
            <Link href={'/docs/getting-started/introduction'}>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="flex items-center justify-between w-full group">
              <Link
                href=""
                className="text-sm font-medium text-gray-900 dark:text-gray-100 group"
              >
                Get started
              </Link>
              <Link href={'/docs/getting-started/introduction'}>
                <ArrowRight className="h-4 w-4 group-hover:hidden" />
                <ArrowUpRight className="h-4 w-4 hidden group-hover:block" />
              </Link>
            </div>
          </SidebarFooter>
        </Sidebar>

        {/* Main Content */}
        <MainContent>
          <Header className="justify-between py-2">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
            </div>
            <div className="flex gap-2 items-center pr-0 lg:pr-8">
              <SearchDialog searchData={allDocs} />
              <ModeToggle />
              <Button
                onClick={() => router.push('https://github.com/ltvprotocol')}
              >
                <RiGithubFill className="h-[1.2rem] w-[1.2rem] transition-all" />
              </Button>
            </div>
          </Header>
          <main className="overflow-auto w-full max-w-4xl mx-auto p-6 lg:px-0 scrollbar-hide">
            <PageWrapper>{children}</PageWrapper>
          </main>
        </MainContent>
      </SidebarProvider>
    </SidebarLayout>
  );
}
