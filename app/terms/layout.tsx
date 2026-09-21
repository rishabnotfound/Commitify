import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Commitify Terms of Service — usage terms, risk disclosure, and data handling for the GitHub contribution graph editor.',
  alternates: { canonical: 'https://commitify.site/terms' },
  openGraph: {
    type: 'article',
    url: 'https://commitify.site/terms',
    title: 'Commitify — Terms of Service',
    description: 'Usage terms, risk disclosure, and data handling.',
    images: [{ url: '/banner.png', width: 1200, height: 630, alt: 'Commitify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commitify — Terms of Service',
    description: 'Usage terms, risk disclosure, and data handling.',
  },
  robots: { index: true, follow: true },
};

const termsLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Commitify Terms of Service',
  url: 'https://commitify.site/terms',
  description: 'Commitify Terms of Service — usage terms, risk disclosure, and data handling.',
  isPartOf: { '@id': 'https://commitify.site#website' },
  inLanguage: 'en',
  about: { '@type': 'SoftwareApplication', name: 'Commitify', url: 'https://commitify.site' },
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://commitify.site' },
    { '@type': 'ListItem', position: 2, name: 'Terms', item: 'https://commitify.site/terms' },
  ],
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(termsLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {children}
    </>
  );
}
