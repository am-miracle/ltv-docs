'use client';
import { ModeToggle } from '@/components/mode-toggle';
import Image from 'next/image';
import { Button } from '@/components/button';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { RiGithubFill } from '@remixicon/react';

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
      {/* Sticky Header */}
      <header className="sticky top-0 z-10 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex-1">{/* Empty space for layout balance */}</div>
          <nav className="flex-1 flex justify-center">
            {/* Navigation links can be added here */}
          </nav>
          <div className="flex-1 flex gap-2 justify-end">
            <ModeToggle />
            <Button
              onClick={() => router.push('https://github.com/ltvprotocol')}
            >
              <RiGithubFill className="h-[1.2rem] w-[1.2rem] transition-all" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col justify-center items-center px-4 py-4 md:py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto flex flex-col items-center max-w-6xl"
        >
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center items-center"
            >
              <Image
                alt="LTV Finance Logo"
                className="h-16 w-auto md:h-20 dark:hidden"
                width={300}
                height={80}
                src="/logos/long-logo-black.svg"
              />
              <Image
                alt="LTV Finance Logo"
                className="h-16 w-auto md:h-20 dark:block hidden"
                width={300}
                height={80}
                src="/logos/long-logo-white.svg"
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-shadow-lg mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            >
              Curatorless Leveraged Tokenized Vaults with Constant Target
              Loan-To-Value Ratio
            </motion.p>
          </div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-row sm:flex-row gap-4 mt-8"
          >
            <Button
              className="px-6 py-3"
              variant={'primary'}
              onClick={() => router.push('/docs/getting-started/introduction')}
              size={'md'}
            >
              Get Started
            </Button>
            <Button
              className="px-6 py-3 gap-2"
              variant={'outline'}
              size={'md'}
              onClick={() => router.push('https://github.com/ltvprotocol')}
            >
              <RiGithubFill className="h-[1.2rem] w-[1.2rem] transition-all" />
              GitHub
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
