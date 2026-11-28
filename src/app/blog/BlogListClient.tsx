'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PageHeader } from '@/components/layout/PageHeader';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Reveal } from '@/components/motion/Reveal';
import { BLOG_POSTS } from '@/content/blogData';
import { Search, Calendar, Clock, ArrowRight, X, SearchX } from 'lucide-react';
import { cn } from '@/lib/utils';

const CATEGORIES = ['All', 'Commute Guides', 'Safety & Tech', 'Fuel Savings', 'Urban Mobility'];

export function BlogListClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const reduce = useReducedMotion();

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch = !q || post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const reset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <div>
      <PageHeader
        badge="Resources & Insights"
        title="SharingWala Commuter Blog"
        description="Factual guides on cutting fuel costs, urban tech corridor mobility, road safety technologies, and peer-to-peer carpooling best practices."
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <div className="container-x section space-y-10">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:w-96">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <input
                id="blog-search"
                type="search"
                placeholder="Search articles by topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] pl-11 pr-11 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-brand-gold-500/60 focus:outline-none focus:ring-2 focus:ring-brand-gold-500/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter by category"
              className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      'min-h-[40px] flex-shrink-0 rounded-full border px-4 text-xs font-bold transition-all duration-300 ease-brand',
                      active
                        ? 'border-brand-gold-500 bg-brand-gold-500 text-slate-950 shadow-glow-gold'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <p className="text-xs text-slate-500" aria-live="polite">
          {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
          {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
        </p>

        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
            <SearchX className="mx-auto h-10 w-10 text-brand-gold-400" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-bold text-white">No articles found</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-400">Try a different keyword or browse all categories.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 min-h-[44px] rounded-xl border border-white/10 px-5 text-sm font-bold text-white transition-colors hover:border-brand-gold-500/40"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredPosts.map((post, i) => (
                <motion.li
                  key={post.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : i * 0.04 }}
                >
                  <SpotlightCard className="group relative flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="rounded-full border border-brand-gold-500/30 bg-brand-gold-500/10 px-3 py-1 font-semibold text-brand-gold-400">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-xl font-bold leading-snug text-white transition-colors duration-300 group-hover:text-brand-gold-300 sm:text-2xl">
                      <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{post.excerpt}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-5 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-brand-gold-500" aria-hidden="true" />
                        {post.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-brand-gold-400">
                        Read article
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-brand group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </SpotlightCard>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </div>
  );
}
