'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, CalendarDays, Plus, Share2 } from 'lucide-react';
import { useToast } from '@/components/sw/ui';
import { PushPrompt } from '@/components/stays/PushPrompt';

const services = {
  rides: ['Find rides', 'My rides', 'my'],
  stays: ['Find stays', 'My trips', 'trips'],
  parking: ['Find parking', 'Bookings', 'bookings'],
};

export function ServiceNav({ service }: { service: keyof typeof services }) {
  const path = usePathname();
  const toast = useToast();
  const [find, history, slug] = services[service];
  const root = '/' + service;
  const tabs = [
    { href: root, label: find, Icon: Search },
    { href: root + '/' + slug, label: history, Icon: CalendarDays },
    ...(service === 'rides' ? [] : [{ href: root + '/host', label: 'Host', Icon: Plus }]),
  ];
  const canShare = service !== 'rides' && path.split('/').length === 3 && !tabs.some(t => t.href === path);
  async function share() {
    const url = new URL(path, window.location.origin).href;
    try {
      if (navigator.share) await navigator.share({ title: document.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast('Link copied.');
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) window.prompt('Copy link', url);
    }
  }
  return (
    <div className="container-x service-tools">
      <nav aria-label={service + ' navigation'}>
        {tabs.map(({ href, label, Icon }) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>
            <Icon size={16} aria-hidden />{label}
          </Link>
        ))}
        {canShare && <button type="button" aria-label="Share listing" onClick={share}><Share2 size={17} /></button>}
      </nav>
      {(path === root || (service !== 'stays' && path === root + '/' + slug)) && <PushPrompt className="mt-4" />}
    </div>
  );
}
