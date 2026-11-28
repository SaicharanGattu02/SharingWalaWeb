import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Reveal } from '@/components/motion/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';
import { BLOG_POSTS } from '@/content/blogData';
import { Calendar, Clock, ArrowLeft, ArrowRight, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

interface Props {
  // Next.js 15+: route params are async.
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: 'Post Not Found' };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    keywords: [
      post.category,
      'carpool tips',
      'Hyderabad commute',
      'bikepool guide',
      'SharingWala blog',
      'daily commute advice',
    ],
    openGraph: {
      title: `${post.title} | ${SITE_CONFIG.name}`,
      description: post.excerpt,
      type: 'article',
      url: `https://${SITE_CONFIG.domain}/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: ['/twitter-image'],
    },
  };
}

/** Lines ending with ":" read as sub-headings; "1. ..." lines as numbered points. */
function ArticleParagraph({ text, first }: { text: string; first: boolean }) {
  const numbered = text.match(/^(\d+)\.\s+(.*)$/);
  if (numbered) {
    const [, n, rest] = numbered;
    const split = rest.indexOf(':');
    return (
      <div className="flex gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
        <span className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-brand-gold-500 font-display text-sm font-bold text-slate-950">
          {n}
        </span>
        <p className="text-base leading-relaxed">
          {split > 0 && split < 60 ? (
            <>
              <strong className="text-white">{rest.slice(0, split + 1)}</strong>
              {rest.slice(split + 1)}
            </>
          ) : (
            rest
          )}
        </p>
      </div>
    );
  }
  if (text.trim().endsWith(':') && text.length < 90) {
    return <h2 className="pt-4 font-display text-2xl font-bold text-white">{text.trim().slice(0, -1)}</h2>;
  }
  return <p className={first ? 'text-lg text-slate-200 sm:text-xl' : undefined}>{text}</p>;
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Same-category posts first, then the rest.
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 2);

  const breadcrumbsData = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: post.title, url: `/blog/${post.slug}` },
  ];

  const articleData = {
    title: post.title,
    description: post.excerpt,
    slug: post.slug,
    publishedAt: post.publishedAt,
    authorName: post.author.name,
    category: post.category,
  };

  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <JsonLd type="Article" data={articleData} />

      <PageHeader
        badge={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}
      />

      <div className="container-x py-14 sm:py-16">
        <div className="mx-auto max-w-[70ch] space-y-10">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-full bg-brand-gold-500/15 font-display font-bold text-brand-gold-400"
                  aria-hidden="true"
                >
                  {post.author.name[0]}
                </div>
                <div>
                  <div className="font-bold text-white">{post.author.name}</div>
                  <div className="text-[11px] text-slate-500">{post.author.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-brand-gold-500" aria-hidden="true" />
                  <time>{post.publishedAt}</time>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-brand-gold-500" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </Reveal>

          <article className="space-y-6 text-[17px] leading-[1.8] text-slate-300">
            {post.content.map((paragraph, idx) => (
              <ArticleParagraph key={idx} text={paragraph} first={idx === 0} />
            ))}
          </article>

          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-brand-gold-500/25 bg-gradient-to-br from-brand-gold-500/[0.10] via-brand-dark-card to-brand-carpool/[0.08] p-8 text-center">
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">Experience Safe, Affordable Commutes Today</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
                Download the free SharingWala mobile app and connect with verified co-workers and neighbors.
              </p>
              <div className="mt-6">
                <Button href="/download" leftIcon={<Smartphone className="h-4 w-4" />}>
                  Download App
                </Button>
              </div>
            </div>
          </Reveal>

          <div className="border-t border-white/[0.06] pt-6">
            <Link
              href="/blog"
              className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-brand-gold-400 hover:text-brand-gold-300"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:-translate-x-1" aria-hidden="true" />
              Back to all articles
            </Link>
          </div>
        </div>

        {relatedPosts.length > 0 && (
          <section aria-labelledby="related-heading" className="mx-auto mt-16 max-w-4xl border-t border-white/[0.06] pt-12">
            <h2 id="related-heading" className="font-display text-2xl font-bold text-white">
              Related resources
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedPosts.map((r) => (
                <SpotlightCard key={r.slug} className="group relative p-6">
                  <span className="text-xs font-semibold text-brand-gold-400">{r.category}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white transition-colors group-hover:text-brand-gold-300">
                    <Link href={`/blog/${r.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {r.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-400">{r.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-gold-400">
                    Read
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </SpotlightCard>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
