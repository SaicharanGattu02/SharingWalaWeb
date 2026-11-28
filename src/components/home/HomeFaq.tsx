import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Accordion } from '@/components/ui/Accordion';
import { Reveal } from '@/components/motion/Reveal';

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export function HomeFaq({ faqs }: { faqs: HomeFaqItem[] }) {
  const items = faqs.map((f, i) => ({ id: `faq-${i + 1}`, title: f.question, content: f.answer }));
  return (
    <section aria-labelledby="faq-title" className="section relative border-t border-white/[0.06] bg-white/[0.015]">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="Questions"
            title="Good to know"
            description="Straight answers about safety, cost-sharing and everyday rides."
          />
          <Reveal>
            <Link
              href="/faq"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand-gold-400 hover:text-brand-gold-300"
            >
              All questions <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <Reveal>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
