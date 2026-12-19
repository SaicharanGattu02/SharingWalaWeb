'use client';

import React, { useEffect, useRef } from 'react';
import type { Map as LeafletMap, Marker } from 'leaflet';
import 'leaflet/dist/leaflet.css';

/** Tap or drag to place your home's pin. Tiles © OpenStreetMap contributors. */
export function PinMap({ lat, lng, onChange }: { lat: number | null; lng: number | null; onChange: (lat: number, lng: number) => void }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const marker = useRef<Marker | null>(null);
  const L = useRef<typeof import('leaflet') | null>(null);
  const cb = useRef(onChange);
  cb.current = onChange;

  const place = (la: number, ln: number, pan = false) => {
    const leaflet = L.current;
    const m = map.current;
    if (!leaflet || !m) return;
    if (!marker.current) {
      const icon = leaflet.divIcon({ className: 'trip-pin trip-pin--dest', html: '<span>🏠</span>', iconSize: [34, 34], iconAnchor: [17, 34] });
      marker.current = leaflet.marker([la, ln], { draggable: true, icon }).addTo(m);
      marker.current.on('dragend', () => {
        const p = marker.current!.getLatLng();
        cb.current(p.lat, p.lng);
      });
    } else marker.current.setLatLng([la, ln]);
    if (pan) m.setView([la, ln], Math.max(m.getZoom(), 15));
  };

  useEffect(() => {
    let cancelled = false;
    import('leaflet').then((mod) => {
      if (cancelled || !el.current || map.current) return;
      const leaflet = mod.default ?? mod;
      L.current = leaflet;
      const m = leaflet.map(el.current, { scrollWheelZoom: false, zoomControl: true });
      leaflet
        .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        })
        .addTo(m);
      map.current = m;
      if (lat !== null && lng !== null) {
        m.setView([lat, lng], 15);
        place(lat, lng);
      } else m.setView([17.385, 78.4867], 11); // Hyderabad
      m.on('click', (e) => {
        place(e.latlng.lat, e.latlng.lng);
        cb.current(e.latlng.lat, e.latlng.lng);
      });
      m.on('focus', () => m.scrollWheelZoom.enable());
      m.on('mouseout', () => m.scrollWheelZoom.disable());
    });
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
      marker.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // External changes (e.g. "use my location") move the pin.
  useEffect(() => {
    if (lat === null || lng === null || !map.current) return;
    const cur = marker.current?.getLatLng();
    if (!cur || Math.abs(cur.lat - lat) > 1e-6 || Math.abs(cur.lng - lng) > 1e-6) place(lat, lng, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lat, lng]);

  return <div ref={el} className="h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-800" />;
}
