import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Commitify — Shape Your GitHub Contribution Graph',
    template: '%s · Commitify',
  },
  description: 'Design and customize your GitHub contribution graph with precision. Click dates, generate backdated commits, and transform your GitHub profile instantly.',
  keywords: ['GitHub', 'contribution graph', 'commits', 'developer tools', 'GitHub profile', 'git history', 'contribution calendar', 'Commitify', 'Rishab Gautam'],
  authors: [{ name: 'Rishab Gautam', url: 'https://rishab.cv' }],
  creator: 'Rishab Gautam',
  publisher: 'Rishab Gautam',
  metadataBase: new URL('https://commitify.site'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://commitify.site',
    siteName: 'Commitify',
    title: 'Commitify - Shape Your GitHub Contribution Graph',
    description: 'Design and customize your GitHub contribution graph with precision. Click dates, generate backdated commits, and transform your GitHub profile instantly.',
    images: [
      {
        url: '/banner.png',
        width: 1200,
        height: 630,
        alt: 'Commitify - GitHub Contribution Graph Editor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commitify - Shape Your GitHub Contribution Graph',
    description: 'Design and customize your GitHub contribution graph with precision.',
    images: ['/banner.png'],
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const SITE = 'https://commitify.site';

const creator = {
  '@type': 'Person',
  '@id': `${SITE}/rishab-gautam#rishab`,
  name: 'Rishab Gautam',
  alternateName: 'rishabnotfound',
  url: `${SITE}/rishab-gautam`,
  birthDate: '2007-01-22',
  jobTitle: 'Co-Founder & DevOps Engineer',
  worksFor: { '@type': 'Organization', name: 'Nept Cloud', url: 'https://nept.cloud' },
  sameAs: [
    'https://rishab.cv',
    'https://nept.cloud/rishab-gautam',
    'https://github.com/rishabnotfound',
    'https://linkedin.com/in/rishabnotfound',
    'https://x.com/rishabnotfound',
    'https://youtube.com/@rishabnotfound',
  ],
};

const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}#website`,
  name: 'Commitify',
  alternateName: 'Commitify — GitHub Contribution Graph Editor',
  url: SITE,
  description: 'Design and customize your GitHub contribution graph. Click dates, generate backdated commits, transform your profile.',
  inLanguage: 'en',
  publisher: creator,
  creator,
  copyrightHolder: creator,
  copyrightYear: 2025,
  license: 'https://opensource.org/licenses/MIT',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${SITE}/?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
};

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}#org`,
  name: 'Commitify',
  url: SITE,
  logo: `${SITE}/icon.png`,
  image: `${SITE}/banner.png`,
  founder: creator,
  foundingDate: '2025',
  sameAs: ['https://github.com/rishabnotfound/Commitify'],
};

const softwareLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${SITE}#software`,
  name: 'Commitify',
  applicationCategory: 'DeveloperApplication',
  applicationSubCategory: 'GitHub Tools',
  operatingSystem: 'Web',
  url: SITE,
  downloadUrl: 'https://github.com/rishabnotfound/Commitify',
  softwareVersion: '1.0.0',
  image: `${SITE}/banner.png`,
  screenshot: `${SITE}/proof.png`,
  license: 'https://opensource.org/licenses/MIT',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: creator,
  publisher: creator,
  inLanguage: 'en',
  featureList: [
    'Visual contribution graph editor',
    'Backdated commit generation',
    'GitHub OAuth integration',
    'Real-time GitHub profile sync',
    'AES-256-GCM encrypted token storage',
  ],
  description: 'Design and automate your GitHub contribution graph with visual editing and backdated commits.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareLd) }} />
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
            },
          }}
        />
      </body>
    </html>
  );
}
