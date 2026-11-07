import React from 'react';
import { SITE_CONFIG } from '@/lib/constants';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ArticleData {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  modifiedAt?: string;
  authorName: string;
  category: string;
}

interface JsonLdProps {
  type:
    | 'Organization'
    | 'SoftwareApplication'
    | 'WebSite'
    | 'FAQPage'
    | 'Breadcrumbs'
    | 'Article'
    | 'Service'
    | 'Custom';
  data?: any;
}

export function JsonLd({ type, data }: JsonLdProps) {
  let schema: any = {};

  if (type === 'WebSite') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      alternateName: ['Share2Go', 'SharingWala App', 'SharingWala Carpool'],
      url: `https://${SITE_CONFIG.domain}`,
      description: SITE_CONFIG.description,
      inLanguage: 'en-IN',
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `https://${SITE_CONFIG.domain}/blog?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    };
  } else if (type === 'Organization') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      legalName: SITE_CONFIG.legalName,
      url: `https://${SITE_CONFIG.domain}`,
      logo: `https://${SITE_CONFIG.domain}/images/logo.png`,
      description: SITE_CONFIG.description,
      sameAs: [
        SITE_CONFIG.socials.twitter,
        SITE_CONFIG.socials.linkedin,
        SITE_CONFIG.socials.instagram,
        SITE_CONFIG.socials.github,
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.safetyHelpline,
        contactType: 'customer support',
        email: SITE_CONFIG.supportEmail,
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Telugu'],
      },
    };
  } else if (type === 'SoftwareApplication') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: SITE_CONFIG.name,
      operatingSystem: 'Android, iOS',
      applicationCategory: 'TravelAndLocalApplication',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
      downloadUrl: SITE_CONFIG.downloadUrls.android,
      installUrl: SITE_CONFIG.downloadUrls.android,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        ratingCount: '1250',
        bestRating: '5',
        worstRating: '1',
      },
      featureList: [
        'Verified Daily Workplace Carpooling',
        'Cost-effective Bikepooling',
        'Hardware Shake-to-SOS Safety Sensor',
        'In-App Calling and Chat',
        'Real-time GPS Route Matching',
        'Dedicated Women-Only Commute Preference',
        'City Stranger Meetups & Social Hangouts',
        'Admin-Governed KYC Verification & Non-Commercial Fare Guardrails',
      ],
    };
  } else if (type === 'FAQPage' && data) {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: data.map((faq: FAQItem) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };
  } else if (type === 'Breadcrumbs' && data) {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: data.map((item: BreadcrumbItem, index: number) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url.startsWith('http')
          ? item.url
          : `https://${SITE_CONFIG.domain}${item.url}`,
      })),
    };
  } else if (type === 'Article' && data) {
    const article = data as ArticleData;
    schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.description,
      url: `https://${SITE_CONFIG.domain}/blog/${article.slug}`,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://${SITE_CONFIG.domain}/blog/${article.slug}`,
      },
      datePublished: article.publishedAt,
      dateModified: article.modifiedAt || article.publishedAt,
      articleSection: article.category,
      inLanguage: 'en-IN',
      author: {
        '@type': 'Person',
        name: article.authorName,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        logo: {
          '@type': 'ImageObject',
          url: `https://${SITE_CONFIG.domain}/icon`,
        },
      },
    };
  } else if (type === 'Service') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${SITE_CONFIG.name} Workplace Carpooling & Bikepooling`,
      provider: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
      },
      serviceType: 'Carpooling and Bikepooling',
      areaServed: [
        { '@type': 'City', name: 'Hyderabad' },
        { '@type': 'City', name: 'Bengaluru' },
        { '@type': 'City', name: 'Pune' },
        { '@type': 'City', name: 'Delhi NCR' },
      ],
      description: SITE_CONFIG.description,
    };
  } else if (type === 'Custom' && data) {
    schema = data;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
