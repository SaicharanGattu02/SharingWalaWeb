'use client';

import React, { useEffect, useRef } from 'react';
import type { Map as LeafletMap, LayerGroup } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Destination, PlannerResult } from '@/lib/tripPlanner';

interface TripMapProps {
  origin: PlannerResult['origin'];
  destinations: Destination[];
  selected: Destination | null;
  onSelect: (id: string) => void;
}

/** Gentle arc between two points (quadratic curve), so the route reads as a journey. */
function arc(a: [number, number], b: [number, number], steps = 48): [number, number][] {
  const [lat1, lon1] = a;
  const [lat2, lon2] = b;
  const mid: [number, number] = [(lat1 + lat2) / 2, (lon1 + lon2) / 2];
  const dx = lon2 - lon1;
  const dy = lat2 - lat1;
  const ctrl: [number, number] = [mid[0] + dx * 0.18, mid[1] - dy * 0.18];
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    pts.push([u * u * lat1 + 2 * u * t * ctrl[0] + t * t * lat2, u * u * lon1 + 2 * u * t * ctrl[1] + t * t * lon2]);
  }
  return pts;
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Interactive map for the trip planner: your city, every matching
 * destination as a dot, and the selected trip as a route. Leaflet is loaded
 * only on this page; tiles © OpenStreetMap contributors (darkened with CSS).
 */
export function TripMap({ origin, destinations, selected, onSelect }: TripMapProps) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const L = useRef<typeof import('leaflet') | null>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // Create the map once.
  useEffect(() => {
    let cancelled = false;
    import('leaflet').then((mod) => {
      if (cancelled || !el.current || map.current) return;
      const leaflet = mod.default ?? mod;
      L.current = leaflet;
      const m = leaflet.map(el.current, {
        zoomControl: false,
        attributionControl: true,
        scrollWheelZoom: false, // never hijack page scrolling
        worldCopyJump: true,
      });
      leaflet.control.zoom({ position: 'bottomright' }).addTo(m);
      leaflet
        .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          className: 'trip-tiles', // darkened in globals.css to match the site
          maxZoom: 12,
          minZoom: 3,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        })
        .addTo(m);
      m.setView([22.5, 79], 4);
      layer.current = leaflet.layerGroup().addTo(m);
      map.current = m;
      // Allow scroll-zoom only after the user interacts with the map.
      m.on('click focus', () => m.scrollWheelZoom.enable());
      m.on('mouseout', () => m.scrollWheelZoom.disable());
      draw();
    });
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Redraw whenever the data or selection changes.
  useEffect(() => {
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [origin, destinations, selected]);

  function draw() {
    const leaflet = L.current;
    const m = map.current;
    const group = layer.current;
    if (!leaflet || !m || !group) return;
    group.clearLayers();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const o: [number, number] = [origin.lat, origin.lon];

    // Other destinations: small dots you can click.
    destinations.forEach((d) => {
      if (selected && d.id === selected.id) return;
      leaflet
        .circleMarker([d.lat, d.lon], {
          radius: 5,
          color: '#07090D',
          weight: 2,
          fillColor: '#94A3B8',
          fillOpacity: 0.9,
        })
        .bindTooltip(`${escapeHtml(d.name)} · ₹${d.pricePerPerson.toLocaleString('en-IN')}`, { direction: 'top', offset: [0, -4] })
        .on('click', () => onSelectRef.current(d.id))
        .addTo(group);
    });

    // Origin.
    leaflet
      .marker(o, {
        icon: leaflet.divIcon({
          className: '',
          html: '<span class="trip-pin trip-pin--origin"></span>',
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        }),
        keyboard: false,
      })
      .bindTooltip(`From ${escapeHtml(origin.name)}`, { direction: 'top', offset: [0, -8] })
      .addTo(group);

    if (selected) {
      const s: [number, number] = [selected.lat, selected.lon];
      const path = arc(o, s);
      leaflet.polyline(path, { color: '#F5B00B', weight: 7, opacity: 0.15, interactive: false }).addTo(group);
      leaflet
        .polyline(path, { color: '#F5B00B', weight: 3, dashArray: '2 8', lineCap: 'round', interactive: false, className: 'trip-route' })
        .addTo(group);
      leaflet
        .marker(s, {
          icon: leaflet.divIcon({
            className: '',
            html: `<span class="trip-pin trip-pin--dest"><span>${escapeHtml(selected.emoji || '')}</span></span>`,
            iconSize: [34, 34],
            iconAnchor: [17, 34],
          }),
          keyboard: false,
        })
        .bindTooltip(`${escapeHtml(selected.name)} · ${selected.distanceKm.toLocaleString('en-IN')} km`, {
          direction: 'top',
          offset: [0, -34],
          permanent: true,
          className: 'trip-tooltip',
        })
        .addTo(group);
      m.flyToBounds(leaflet.latLngBounds([o, s]).pad(0.35), { animate: !reduce, duration: 0.8, maxZoom: 8 });
    } else if (destinations.length > 0) {
      const b = leaflet.latLngBounds([o, ...destinations.map((d) => [d.lat, d.lon] as [number, number])]);
      m.flyToBounds(b.pad(0.1), { animate: !reduce, duration: 0.8, maxZoom: 7 });
    } else {
      m.setView(o, 5);
    }
  }

  return (
    <div
      ref={el}
      role="region"
      aria-label={selected ? `Map: route from ${origin.name} to ${selected.name}` : `Map of trip ideas from ${origin.name}`}
      className="trip-map h-full w-full"
    />
  );
}
