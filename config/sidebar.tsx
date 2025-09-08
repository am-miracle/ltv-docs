import {
  BookOpen,
  FileText,
  Settings,
  Zap,
  Shield,
  Code,
  Users,
  TrendingUp,
  Play,
  Download,
  Eye,
  Gavel,
  FileCode,
  Hammer,
  Database,
  Link,
  TestTube,
  Coins,
  Book,
  Calculator,
  Lock,
} from 'lucide-react';

export interface SidebarNavItem {
  title: string;
  defaultOpen: boolean;
  href?: string;
  pages?: {
    title: string;
    href: string;
    icon?: React.ReactElement;
  }[];
}

export const sidebarNav: SidebarNavItem[] = [
  {
    title: 'Getting Started',
    defaultOpen: true,
    pages: [
      {
        title: 'Introduction',
        href: '/docs/getting-started/introduction',
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        title: 'Quick Start',
        href: '/docs/getting-started/quick-start',
        icon: <Zap className="h-4 w-4" />,
      },
      {
        title: 'Installation',
        href: '/docs/getting-started/installation',
        icon: <Download className="h-4 w-4" />,
      },
    ],
  },
  {
    title: 'Protocol',
    defaultOpen: true,
    pages: [
      {
        title: 'Overview',
        href: '/docs/protocol/overview',
        icon: <Eye className="h-4 w-4" />,
      },
      {
        title: 'ERC-4626 Implementation',
        href: '/docs/protocol/erc-4626',
        icon: <Shield className="h-4 w-4" />,
      },
      {
        title: 'LTV Ratio Management',
        href: '/docs/protocol/ltv-ratio',
        icon: <TrendingUp className="h-4 w-4" />,
      },
      {
        title: 'Auction System',
        href: '/docs/protocol/auctions',
        icon: <Gavel className="h-4 w-4" />,
      },
    ],
  },
  {
    title: 'Smart Contracts',
    defaultOpen: false,
    pages: [
      {
        title: 'Vault Contract',
        href: '/docs/contracts/vault',
        icon: <Database className="h-4 w-4" />,
      },
      {
        title: 'Auction Contract',
        href: '/docs/contracts/auction',
        icon: <Hammer className="h-4 w-4" />,
      },
      {
        title: 'ABI Reference',
        href: '/docs/contracts/abi',
        icon: <FileCode className="h-4 w-4" />,
      },
    ],
  },
  {
    title: 'Integrations',
    defaultOpen: false,
    pages: [
      {
        title: 'Lending Protocols',
        href: '/docs/integrations/lending',
        icon: <Users className="h-4 w-4" />,
      },
      {
        title: 'Asset Support',
        href: '/docs/integrations/assets',
        icon: <Coins className="h-4 w-4" />,
      },
      {
        title: 'Connectors',
        href: '/docs/integrations/connectors',
        icon: <Link className="h-4 w-4" />,
      },
    ],
  },
  {
    title: 'Testnet',
    defaultOpen: false,
    pages: [
      {
        title: 'Ghost Testnet',
        href: '/docs/testnet/ghost',
        icon: <TestTube className="h-4 w-4" />,
      },
      {
        title: 'Getting Test Tokens',
        href: '/docs/testnet/tokens',
        icon: <Coins className="h-4 w-4" />,
      },
      {
        title: 'Testing Guide',
        href: '/docs/testnet/testing',
        icon: <Play className="h-4 w-4" />,
      },
    ],
  },
  {
    title: 'Research',
    defaultOpen: false,
    pages: [
      {
        title: 'Protocol Paper',
        href: '/docs/research/paper',
        icon: <Book className="h-4 w-4" />,
      },
      {
        title: 'Mathematical Framework',
        href: '/docs/research/mathematics',
        icon: <Calculator className="h-4 w-4" />,
      },
      {
        title: 'Security Model',
        href: '/docs/research/security',
        icon: <Lock className="h-4 w-4" />,
      },
    ],
  },
];
