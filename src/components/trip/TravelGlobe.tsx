'use client';

import { useEffect, useRef, useState } from 'react';
import { Map as TravelMap, Marker, AttributionControl } from 'maplibre-gl';
import { LocateFixed, Minus, Plus } from 'lucide-react';
import { routeBounds } from '@/lib/routeBounds';
import { geoInterpolate } from 'd3-geo';
import { useTheme } from '@/lib/sw/theme';
import Earth, { type Props } from './Earth';

type Place = { name: string; lon: number; lat: number };
const home = { name: 'Hyderabad', lon: 78.49, lat: 17.39 };
function globeZoom(el: HTMLElement) {
  const diameter = Math.min(el.clientHeight, el.clientWidth) * 1.05;
  return Math.max(0, Math.log2(diameter * Math.PI / 512));
}

function previewZoom(el: HTMLElement) {
  return Math.max(2.35, globeZoom(el) + 0.5);
}

const coords = (place: Place): [number, number] => [place.lon, place.lat];

export default function TravelGlobe(props: Props) {
  const { resolved } = useTheme();
  const hero = Boolean(props.hero);
  const hasOrigin = useRef(false);
  hasOrigin.current = Boolean(props.origin);
  const host = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<TravelMap>();
  const [failed, setFailed] = useState(false);
  const { origin = home, selected, destinations, focusKey } = props;
  const select = useRef(props.onSelect);
  useEffect(() => { select.current = props.onSelect; }, [props.onSelect]);

  useEffect(() => {
    if (failed || !host.current) return;
    let view: TravelMap;
    try {
      view = new TravelMap({
        container: host.current,
        style: 'https://tiles.openfreemap.org/styles/' + (resolved === 'dark' ? 'dark' : hero ? 'positron' : 'liberty'),
        center: hero ? [48, 18] : [79, 22], zoom: hero ? globeZoom(host.current) : 1.6, minZoom: 0, maxZoom: 16,
        attributionControl: false, scrollZoom: false, renderWorldCopies: false,
      });
    } catch {
      setFailed(true);
      return;
    }
    view.addControl(new AttributionControl({ compact: true }), 'bottom-right');
    const timeout = window.setTimeout(() => setFailed(true), 15000);
    let interacted = false;
    view.on('dragstart', () => { interacted = true; });
    view.on('zoomstart', e => { if (e.originalEvent) interacted = true; });
    const observer = new ResizeObserver(() => {
      view.resize();
      if (hero && !interacted) view.setZoom(hasOrigin.current ? previewZoom(view.getContainer()) : globeZoom(view.getContainer()));
    });
    observer.observe(host.current);
    view.on('error', () => {
      if (!view.getStyle()?.version) setFailed(true);
    });
    view.once('style.load', () => {
      view.setProjection({ type: 'globe' });
      const dark = resolved === 'dark';
      view.setSky({
        'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 0.85, 5, 0.4, 7, 0],
        'sky-color': hero ? (dark ? '#0c2029' : '#edf3f7') : dark ? '#0a1c2b' : '#d6f1fa',
        'horizon-color': dark ? '#71c9e2' : '#ffffff',
        'sky-horizon-blend': 0.4,
      });
      for (const layer of view.getStyle().layers) {
        if (hero && layer.type === 'fill' && layer['source-layer'] === 'water') {
          view.setPaintProperty(layer.id, 'fill-color', dark ? '#112f43' : '#b8cbd1');
        }
        if (layer.type === 'symbol' && layer.layout?.['text-field']) {
          if (hero) {
            view.setLayoutProperty(layer.id, 'text-size', ['interpolate', ['linear'], ['zoom'], 0, 9, 2, 11, 6, 14]);
          }
          view.setPaintProperty(layer.id, 'text-color', dark ? '#edf6ff' : '#1e3543');
          view.setPaintProperty(layer.id, 'text-halo-color', dark ? '#112332' : '#ffffff');
          view.setPaintProperty(layer.id, 'text-halo-width', 1);
        }
      }
      view.addSource('india', { type: 'geojson', data: '/india-border.geojson' });
      if (hero) view.addLayer({ id: 'india-highlight', type: 'fill', source: 'india',
        paint: { 'fill-color': '#ffb338', 'fill-opacity': dark ? 0.23 : 0.17 } });
      view.addLayer({ id: 'india-line', type: 'line', source: 'india',
        paint: { 'line-color': resolved === 'dark' ? '#ffc107' : '#e48417', 'line-width': 1.5 } });
    });
    view.once('load', () => {
      clearTimeout(timeout);
      setMap(view);
    });
    return () => {
      observer.disconnect();
      clearTimeout(timeout);
      view.remove();
      setMap(undefined);
    };
  }, [resolved, failed, hero]);

  function recenter(view: TravelMap) {
    if (selected) {
      view.stop();
      view.fitBounds(routeBounds(coords(origin), coords(selected)), {
        padding: 72, maxZoom: 8, bearing: 0, pitch: 0, duration: 0,
      });
    } else {
      view.easeTo({ center: coords(origin), zoom: hero ? previewZoom(view.getContainer()) : 2.5, duration: 450 });
    }
  }

  useEffect(() => {
    if (!map || (hero && !props.origin)) return;
    let removed = false;
    const markRemoved = () => { removed = true; };
    map.on("remove", markRemoved);
    const pins: Marker[] = [];
    function addPin(place: Place, id?: string) {
      const el = document.createElement(id ? 'button' : 'span');
      el.className = 'travel-pin' + (id && id !== selected?.id ? ' destination-pin' : '');
      el.textContent = place.name;
      if (hero) {
        el.classList.add(id ? 'trip-point' : 'departure-point');
        el.title = place.name;
        if (id) el.setAttribute('aria-label', 'Plan a trip to ' + place.name);
      }
      if (id && el instanceof HTMLButtonElement) {
        el.type = 'button';
        el.addEventListener('click', () => select.current?.(id));
      }
      pins.push(new Marker({ element: el, anchor: hero && id ? 'center' : 'bottom' }).setLngLat(coords(place)).addTo(map!));
    }
    const cities = selected ? [selected] : destinations || [];
    if (hero && !cities.length) {
      addPin(origin);
      recenter(map);
      return () => {
        if (removed) return;
        map.off("remove", markRemoved);
        pins.forEach(pin => pin.remove());
      };
    }
    for (const city of cities) addPin(city, city.id);
    addPin(origin);
    map.addSource('connections', { type: 'geojson', data: {
      type: 'MultiLineString', coordinates: cities.map(city => {
        const interpolate = geoInterpolate(coords(origin), coords(city));
        return Array.from({ length: 97 }, (_, i) => interpolate(i / 96));
      }),
    } });
    map.addLayer({ id: 'routes', type: 'line', source: 'connections', paint: {
      'line-color': selected ? '#db9200' : resolved === 'dark' ? '#7de3de' : '#207787',
      'line-opacity': hero ? 0.55 : 1, 'line-width': hero ? 1 : selected ? 3 : 1.5, 'line-dasharray': [3, 2],
    } });
    recenter(map);
    return () => {
      if (removed) return;
      map.off("remove", markRemoved);
      pins.forEach(pin => pin.remove());
      if (map.getContainer().isConnected && map.getStyle()?.layers?.some(layer => layer.id === 'routes')) {
        map.removeLayer('routes');
        map.removeSource('connections');
      }
    };
  }, [map, origin, destinations, selected, focusKey, hero]);

  if (failed) return <Earth {...props} />;
  return (
    <div className="travel-map">
      <div ref={host} className="travel-map-host" />
      {!map && <span role="status" className="map-loading">Loading map...</span>}
      {map && <div className="map-actions">
        <button aria-label="Zoom in" onClick={() => map.zoomIn()}><Plus size={18} /></button>
        <button aria-label="Zoom out" onClick={() => map.zoomOut()}><Minus size={18} /></button>
        <button aria-label="Recenter" onClick={() => recenter(map)}><LocateFixed size={18} /></button>
      </div>}
    </div>
  );
}
