'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Car, House, CircleParking, MessagesSquare } from 'lucide-react';

const shortcuts = [
  { href: '/notifications', label: 'Notifications', Icon: Bell },
  { href: '/rides/my', label: 'My rides', Icon: Car },
  { href: '/stays/trips', label: 'My stays', Icon: House },
  { href: '/parking/bookings', label: 'My parking', Icon: CircleParking },
  { href: '/messages', label: 'Messages', Icon: MessagesSquare },
];

export function TravelShortcuts() {
  const path = usePathname();
  if (path.startsWith('/messages/') || /\/(new|edit)(\/|$)/.test(path)) return null;
  return (
    <nav aria-label="My travel" className="container-x my-8 grid grid-cols-2 gap-3 md:grid-cols-5">
      {shortcuts.map(({href,label,Icon}) => (
        <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}
          className="flex items-center justify-center gap-2 rounded-2xl border border-current/20 px-2 py-4 text-sm font-bold hover:border-brand-gold-500 aria-[current=page]:text-brand-gold-400">
          <Icon size={18} aria-hidden />{label}
        </Link>
      ))}
    </nav>
  );
}
