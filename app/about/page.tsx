import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Github, Linkedin, Twitter, Globe, Youtube, Mail, MapPin, Code2, Rocket } from 'lucide-react';
import { Footer } from '@/components/Footer';

const CREATOR = {
  name: 'Rishab Gautam',
  handle: 'rishabnotfound',
  role: 'Co-Founder & DevOps Engineer at Nept Cloud',
  location: 'Delhi, India',
  born: '2007-01-22',
  bio: 'Software developer and entrepreneur. Creator of Commitify. Co-founded Nept Cloud — a developer-focused cloud platform for deploying, hosting, and scaling apps. Ships across the stack: web-push, terminals, VPS control planes, streaming, authenticators.',
  sites: {
    portfolio: 'https://rishab.cv',
    nept: 'https://nept.cloud/rishab-gautam',
  },
  socials: {
    github: 'https://github.com/rishabnotfound',
    linkedin: 'https://linkedin.com/in/rishabnotfound',
    twitter: 'https://x.com/rishabnotfound',
    youtube: 'https://youtube.com/@rishabnotfound',
  },
  languages: ['JavaScript', 'TypeScript', 'C', 'Python', 'Go', 'Lua', 'PHP'],
  stack: ['React', 'Next.js', 'Vue.js', 'Node.js', 'Prisma', 'Socket.io', 'Docker', 'Nginx', 'PostgreSQL', 'MongoDB'],
  focus: ['Web scraping', 'Reverse engineering', 'Cryptography', 'HLS streaming', 'WebGL', 'DevOps'],
  projects: [
    { name: 'Nept Cloud', desc: 'Developer-focused cloud platform', url: 'https://nept.cloud' },
    { name: 'Commitify', desc: 'GitHub contribution-graph automation', url: 'https://commitify.site' },
    { name: 'Layla', desc: 'Web-push platform (~160K subscribers)' },
    { name: 'Syella', desc: 'Cross-platform terminal for Windows & macOS' },
    { name: 'MakimaKey', desc: 'Offline TOTP authenticator for Android' },
    { name: 'DeltaSys', desc: 'Browser-based VPS control plane' },
    { name: 'RezePlayer', desc: 'HLS/MP4 video engine' },
    { name: 'MongoSync', desc: 'MongoDB sync tool' },
    { name: 'Maki-HLS-Proxy', desc: 'HLS streaming proxy' },
  ],
  contributions: ['Node.js', 'PreMiD', 'FMHY'],
  education: [
    { school: 'IILM University, Gurugram', degree: 'B.Tech, Computer Science & Engineering', years: '2026–Present' },
    { school: 'Apeejay School, Panchsheel Park', degree: 'Class XII CBSE (PCM) — 7.7 CGPA', years: '2024–2025' },
    { school: 'Apeejay School, Panchsheel Park', degree: 'Class X CBSE — 8.1 CGPA', years: '2022–2023' },
  ],
};

export const metadata: Metadata = {
  title: 'About Rishab Gautam — Creator of Commitify',
  description: `${CREATOR.name} (@${CREATOR.handle}) — ${CREATOR.role}. Creator of Commitify. Software developer and entrepreneur based in ${CREATOR.location}. Projects: Nept Cloud, Layla, Syella, MakimaKey, DeltaSys.`,
  keywords: ['Rishab Gautam', 'rishabnotfound', 'Nept Cloud', 'Commitify creator', 'Rishab Gautam developer', 'Rishab Gautam DevOps', 'rishab.cv', 'Rishab Gautam Delhi', 'Rishab Gautam founder'],
  alternates: { canonical: 'https://commitify.site/about' },
  other: {
    'profile:first_name': 'Rishab',
    'profile:last_name': 'Gautam',
    'profile:username': 'rishabnotfound',
    'profile:gender': 'male',
    'article:author': 'Rishab Gautam',
    'author:birthdate': '2007-01-22',
  },
  openGraph: {
    type: 'profile',
    url: 'https://commitify.site/about',
    title: 'About Rishab Gautam — Creator of Commitify',
    description: `${CREATOR.role}. Creator of Commitify. Portfolio: rishab.cv`,
    images: [{ url: '/banner.png', width: 1200, height: 630, alt: 'Rishab Gautam — Commitify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Rishab Gautam — Creator of Commitify',
    description: `${CREATOR.role}. Creator of Commitify.`,
    creator: '@rishabnotfound',
  },
  robots: { index: true, follow: true },
};

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://commitify.site/about#rishab',
  name: CREATOR.name,
  alternateName: CREATOR.handle,
  url: 'https://commitify.site/about',
  mainEntityOfPage: 'https://commitify.site/about',
  image: 'https://commitify.site/banner.png',
  gender: 'male',
  birthDate: CREATOR.born,
  birthPlace: { '@type': 'Place', name: 'Delhi, India' },
  jobTitle: 'Co-Founder & DevOps Engineer',
  worksFor: { '@type': 'Organization', name: 'Nept Cloud', url: 'https://nept.cloud' },
  address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressCountry: 'IN' },
  nationality: 'Indian',
  knowsLanguage: ['English', 'Hindi'],
  knowsAbout: [...CREATOR.languages, ...CREATOR.stack, ...CREATOR.focus],
  alumniOf: CREATOR.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
  sameAs: [
    CREATOR.sites.portfolio,
    CREATOR.sites.nept,
    CREATOR.socials.github,
    CREATOR.socials.linkedin,
    CREATOR.socials.twitter,
    CREATOR.socials.youtube,
    'https://github.com/rishabnotfound',
  ],
  description: CREATOR.bio,
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://commitify.site' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://commitify.site/about' },
  ],
};

const aboutPageLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': 'https://commitify.site/about#page',
  url: 'https://commitify.site/about',
  name: 'About Rishab Gautam — Creator of Commitify',
  description: `${CREATOR.role}. Creator of Commitify.`,
  inLanguage: 'en',
  isPartOf: { '@id': 'https://commitify.site#website' },
  mainEntity: { '@id': 'https://commitify.site/about#rishab' },
  primaryImageOfPage: 'https://commitify.site/banner.png',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden" itemScope itemType="https://schema.org/Person">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <meta itemProp="name" content="Rishab Gautam" />
      <meta itemProp="birthDate" content="2007-01-22" />
      <time itemProp="birthDate" dateTime="2007-01-22" aria-hidden="true" className="sr-only absolute w-px h-px overflow-hidden">Rishab Gautam, born 22 January 2007</time>

      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-neon-green-500/10 rounded-full blur-[120px]" />
      </div>

      <main className="flex-1 px-6 py-16 sm:py-20 relative z-10">
        <article className="max-w-3xl mx-auto">
          <Link href="/" className="inline-block mb-10">
            <Image src="/banner.png" alt="Commitify" width={140} height={36} className="h-8 w-auto opacity-70 hover:opacity-100 transition-opacity" />
          </Link>

          <header className="mb-12">
            <p className="text-neon-green-400 text-sm font-medium mb-3">About the creator</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2 leading-tight">
              {CREATOR.name}
            </h1>
            <p className="text-white/20 text-[10px] font-mono tracking-wider mb-4 select-none" aria-label="Born 22 January 2007">
              build.<time dateTime="2007-01-22">2007.01.22</time>
            </p>
            <p className="text-white/60 text-lg mb-6">
              {CREATOR.role} · Creator of Commitify
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-white/50">
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{CREATOR.location}</span>
              <a href={CREATOR.sites.portfolio} target="_blank" rel="noopener noreferrer me" className="flex items-center gap-1.5 hover:text-neon-green-400 transition-colors">
                <Globe className="w-3.5 h-3.5" />rishab.cv
              </a>
              <a href={CREATOR.sites.nept} target="_blank" rel="noopener noreferrer me" className="flex items-center gap-1.5 hover:text-neon-green-400 transition-colors">
                <Rocket className="w-3.5 h-3.5" />nept.cloud/rishab-gautam
              </a>
            </div>
          </header>

          <section className="liquid-glass rounded-2xl p-6 sm:p-8 mb-8">
            <h2 className="text-xl font-semibold text-white mb-3">Bio</h2>
            <p className="text-white/70 leading-relaxed">{CREATOR.bio}</p>
            <p className="text-white/70 leading-relaxed mt-4">
              Full portfolio and up-to-date work at{' '}
              <a href={CREATOR.sites.portfolio} target="_blank" rel="noopener noreferrer me" className="text-neon-green-400 hover:underline">rishab.cv</a>{' '}
              and{' '}
              <a href={CREATOR.sites.nept} target="_blank" rel="noopener noreferrer me" className="text-neon-green-400 hover:underline">nept.cloud/rishab-gautam</a>.
            </p>
          </section>

          <section className="liquid-glass rounded-2xl p-6 sm:p-8 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2"><Code2 className="w-5 h-5 text-neon-green-400" />Skills</h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-white/40 mb-2">Languages</p>
                <div className="flex flex-wrap gap-2">
                  {CREATOR.languages.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md bg-white/5 text-white/70 border border-white/5">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-white/40 mb-2">Stack</p>
                <div className="flex flex-wrap gap-2">
                  {CREATOR.stack.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md bg-white/5 text-white/70 border border-white/5">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-white/40 mb-2">Focus</p>
                <div className="flex flex-wrap gap-2">
                  {CREATOR.focus.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md bg-neon-green-500/10 text-neon-green-400 border border-neon-green-500/20">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="liquid-glass rounded-2xl p-6 sm:p-8 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Projects</h2>
            <ul className="space-y-3">
              {CREATOR.projects.map((p) => (
                <li key={p.name} className="flex items-start justify-between gap-4 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                  <div>
                    <p className="text-white font-medium">{p.name}</p>
                    <p className="text-white/50 text-sm">{p.desc}</p>
                  </div>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-neon-green-400 text-sm hover:underline shrink-0 mt-1">Visit</a>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-white/40 text-sm mt-4">Open-source contributions: {CREATOR.contributions.join(', ')}.</p>
          </section>

          <section className="liquid-glass rounded-2xl p-6 sm:p-8 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Education</h2>
            <ul className="space-y-3">
              {CREATOR.education.map((e, i) => (
                <li key={i}>
                  <p className="text-white">{e.school}</p>
                  <p className="text-white/50 text-sm">{e.degree} · {e.years}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="liquid-glass rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-4">Links</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              <a href={CREATOR.sites.portfolio} target="_blank" rel="noopener noreferrer me" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"><Globe className="w-4 h-4" />rishab.cv</a>
              <a href={CREATOR.sites.nept} target="_blank" rel="noopener noreferrer me" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"><Rocket className="w-4 h-4" />Nept Cloud</a>
              <a href={CREATOR.socials.github} target="_blank" rel="noopener noreferrer me" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"><Github className="w-4 h-4" />GitHub</a>
              <a href={CREATOR.socials.linkedin} target="_blank" rel="noopener noreferrer me" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"><Linkedin className="w-4 h-4" />LinkedIn</a>
              <a href={CREATOR.socials.twitter} target="_blank" rel="noopener noreferrer me" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"><Twitter className="w-4 h-4" />X / Twitter</a>
              <a href={CREATOR.socials.youtube} target="_blank" rel="noopener noreferrer me" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 transition-colors"><Youtube className="w-4 h-4" />YouTube</a>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
