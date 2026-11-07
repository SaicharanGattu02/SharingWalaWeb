import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { JsonLd } from '@/components/seo/JsonLd';
import { BLOG_POSTS } from '@/content/blogData';
import { Calendar, Clock, ArrowLeft, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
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

export default function BlogPostDetailPage({ params }: Props) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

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
        breadcrumbs={[
          { label: 'Blog', href: '/blog' },
          { label: post.title },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Author & Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-brand-dark-card border border-brand-dark-border text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-gold-500/20 text-brand-gold-400 flex items-center justify-center font-bold">
              {post.author.name[0]}
            </div>
            <div>
              <div className="font-bold text-white">{post.author.name}</div>
              <div className="text-[11px] text-slate-400">{post.author.role}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-gold-500" />
              <span>{post.publishedAt}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-gold-500" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>

        {/* Article Body */}
        <article className="text-slate-300 text-base leading-relaxed space-y-6">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </article>

        {/* In-Article App Banner */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-brand-gold-500/10 to-brand-carpool/10 border border-brand-gold-500/30 text-center space-y-4">
          <h3 className="text-xl font-bold text-white">
            Experience Safe, Affordable Commutes Today
          </h3>
          <p className="text-xs text-slate-300 max-w-md mx-auto">
            Download the free SharingWala mobile app and connect with verified
            co-workers and neighbors.
          </p>
          <Button href="/download" variant="primary" size="sm" leftIcon={<Smartphone className="w-4 h-4" />}>
            Download App
          </Button>
        </div>

        {/* Back Link & Navigation */}
        <div className="pt-6 border-t border-brand-dark-border flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-gold-400 hover:text-brand-gold-300"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="space-y-6 pt-10 border-t border-white/5">
            <h3 className="text-xl font-bold text-white">Related Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((r) => (
                <Card key={r.slug} hoverEffect className="space-y-3">
                  <Badge variant="gold">{r.category}</Badge>
                  <h4 className="text-base font-bold text-white hover:text-brand-gold-400 transition-colors">
                    <Link href={`/blog/${r.slug}`}>{r.title}</Link>
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2">{r.excerpt}</p>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
