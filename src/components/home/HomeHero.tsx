import Link from 'next/link';
import { ArrowUpRight, MapPinned, House, CircleParking, Car, Route } from 'lucide-react';
import { HeroGlobe } from '../trip/Globe';
import { PushPrompt } from '@/components/stays/PushPrompt';
import { TripStart } from './TripStart';

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="departure">
      <div className="container-x">
        <PushPrompt className="mb-5" />
        <div className="poster">
          <div className="intro anim-rise">
            <p className="eyebrow">SharingWala &nbsp; / &nbsp; India</p>
            <h1 id="hero-title">Where to <em>next?</em></h1>
            <p>Share a commute, book a place to stay or plan your whole trip.</p>
            <nav aria-label="Travel services" className="service-grid">
              {[
                { href: '/rides', label: 'Find a ride', hint: 'Carpool or bikepool', Icon: Car },
                { href: '/stays', label: 'Find a stay', hint: 'Homes and rooms', Icon: House },
                { href: '/parking', label: 'Book parking', hint: 'Nearby spaces', Icon: CircleParking },
                { href: '/trip-planner', label: 'Plan a trip', hint: 'Budget and itinerary', Icon: Route },
              ].map(({href, label, hint, Icon}) => (
                <Link key={href} href={href}>
                  <span className="flex items-center justify-between"><Icon size={23}/><ArrowUpRight size={17}/></span>
                  <strong>{label}</strong>
                  <small>{hint}</small>
                </Link>
              ))}
            </nav>
          </div>
          <div className="print">
            <HeroGlobe />
            <a href="#plan" className="stamp">
              <MapPinned size={18} /> Plan your escape <span>↓</span>
            </a>
          </div>
        </div>
        <TripStart />
      </div>
    </section>
  );
}
