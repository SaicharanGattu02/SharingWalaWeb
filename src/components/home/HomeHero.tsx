import Link from 'next/link';
import { ArrowUpRight, MapPinned, Smartphone, Bike, Car } from 'lucide-react';
import { HeroGlobe } from '../trip/Globe';
import { TripStart } from './TripStart';

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="departure">
      <div className="container-x">
        <div className="poster">
          <div className="intro anim-rise">
            <p className="eyebrow">Shared rides &nbsp; / &nbsp; India</p>
            <h1 id="hero-title">
              Go further.
              <br />
              <em>Spend less.</em>
            </h1>
            <p>
              Share your daily commute or plan a weekend away. See the route, split the costs and find your
              travel crew with SharingWala.
            </p>
            <div className="links">
              <Link href="/download" className="action">
                <Smartphone size={19} /> Get the app
              </Link>
              <Link href="/how-it-works">
                How it works <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="modes">
              <a href="#ride-modes">
                <Car /> Carpool
              </a>
              <a href="#ride-modes">
                <Bike /> Bikepool
              </a>
              <Link href="/features">Safety features</Link>
            </div>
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
