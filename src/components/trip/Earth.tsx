"use client";
import { useEffect, useRef, useState } from "react";
import { geoOrthographic, geoPath, geoGraticule10, geoDistance } from "d3-geo";
import { feature, mesh } from "topojson-client";
import type { Topology, Objects } from "topojson-specification";
import atlas from "world-atlas/countries-110m.json";
import { Pause, Play, Plus, Minus, LocateFixed } from "lucide-react";
import type { Destination, PlannerResult } from "@/lib/tripPlanner";

const world = atlas as unknown as Topology<Objects>;
const land = feature(world, world.objects.land);
const borders = mesh(world, world.objects.countries, (a, b) => a !== b);
const grid = geoGraticule10();
type Point = [number, number];
export type Props = {
  hero?: boolean;
  origin?: PlannerResult["origins"][number];
  destinations?: Pick<Destination, "id" | "name" | "lat" | "lon">[];
  selected?: Destination | null;
  onSelect?: (id: string) => void;
  focusKey?: number;
};
const coord = (p: { lat: number; lon: number }): Point => [p.lon, p.lat];
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

export default function Earth(props: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  const action = useRef<(name: string) => void>(() => {});
  const latest = useRef(props);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const projection = geoOrthographic().precision(0.65),
      path = geoPath(projection, ctx);
    let lon = 78,
      lat = 18,
      zoom = 1,
      w = 0,
      h = 0,
      r = 0,
      visible = false,
      frame = 0,
      last = 0,
      spin = !reduced.matches && !latest.current.origin && !latest.current.hero;
    let target: number[] | null = null;
    let hits: { id: string; x: number; y: number }[] = [];
    const fingers = new Map<number, Point>();
    let moved = 0;
    setPlaying(spin);
    function draw() {
      const { origin, selected, destinations } = latest.current;
      const x = w / 2,
        y = h / 2;
      r = Math.min(w, h) * (latest.current.hero ? 0.47 : 0.445) * zoom;
      if (!r) return;
      projection.translate([x, y]).scale(r).rotate([-lon, -lat]);
      ctx.clearRect(0, 0, w, h);
      const disc = (x: number, y: number, r: number, c: string) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.fill();
      };
      const gradient = ctx.createRadialGradient(
        x - r * 0.42,
        y - r * 0.55,
        0,
        x,
        y,
        r,
      );
      gradient.addColorStop(0, "#21798a");
      gradient.addColorStop(0.7, "#103e56");
      gradient.addColorStop(1, "#071f35");
      ctx.save();
      ctx.shadowBlur = 22;
      ctx.shadowColor = "#48dce477";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.beginPath();
      path(grid);
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = "#9ee8fb33";
      ctx.stroke();
      ctx.beginPath();
      path(land);
      ctx.fillStyle = "#4cb6a4";
      ctx.fill();
      ctx.strokeStyle = "#a7efcd";
      ctx.lineWidth = 0.85;
      ctx.stroke();
      ctx.beginPath();
      path(borders);
      ctx.strokeStyle = "#123e5080";
      ctx.stroke();
      const shade = ctx.createRadialGradient(
        x - r * 0.35,
        y - r * 0.36,
        r * 0.24,
        x,
        y,
        r,
      );
      shade.addColorStop(0, "#ffffff08");
      shade.addColorStop(0.85, "#00132c65");
      shade.addColorStop(1, "#000d2888");
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, w, h);
      const project = (p: Point) =>
        geoDistance(p, [lon, lat]) < Math.PI / 2 ? projection(p) : null;
      const start: Point = origin ? coord(origin) : [78.49, 17.39];
      const ends: Point[] = selected
        ? [coord(selected)]
        : origin
          ? []
          : [
              [2.35, 48.86],
              [139.7, 35.68],
              [151, -33.87],
              [18.42, -33.92],
              [-74, 40.71],
            ];
      ctx.strokeStyle = "#ffda78";
      ctx.lineWidth = origin ? 2.6 : 1.3;
      ctx.setLineDash([5, 5]);
      for (const end of ends) {
        ctx.beginPath();
        path({ type: "LineString", coordinates: [start, end] });
        ctx.stroke();
        const p = project(end);
        if (p) disc(...p, 3, "#ffd86a");
      }
      ctx.setLineDash([]);
      hits = [];
      for (const d of destinations ?? []) {
        const p = project(coord(d));
        if (!p) continue;
        hits.push({ id: d.id, x: p[0], y: p[1] });
        disc(...p, 4, "#08283b");
        disc(...p, 2.6, "#c2ebef");
      }
      const a = project(start);
      if (a) {
        if (latest.current.hero && !origin && !spin && !target && a[0] > 50 && a[0] < w - 50 && a[1] > 48 && a[1] < h) {
          ctx.save();
          ctx.font = "bold 12px system-ui";
          ctx.textAlign = "center";
          ctx.fillStyle = "#ffcf68";
          ctx.beginPath();
          ctx.roundRect(a[0] - 45, a[1] - 42, 90, 25, 12);
          ctx.fill();
          ctx.fillStyle = "#102634";
          ctx.fillText("Hyderabad", a[0], a[1] - 25);
          ctx.restore();
        }
        disc(...a, 7, "white");
        disc(...a, 4, "#133551");
      }
      if (selected) {
        const b = project(coord(selected));
        if (b) {
          disc(...b, 15, "#ffcc5544");
          disc(...b, 8, "#ffce60");
          disc(...b, 3, "#122333");
          ctx.font = "bold 13px sans-serif";
          ctx.textAlign = "center";
          const label = selected.name + "  \u00b7  " + selected.distanceKm.toLocaleString("en-IN") + " km";
          const width = Math.min(w - 16, ctx.measureText(label).width + 22);
          const left = clamp(b[0] - width / 2, 8, w - width - 8),
            top = b[1] < 55 ? b[1] + 15 : b[1] - 46;
          ctx.fillStyle = "#062334ee";
          ctx.beginPath();
          ctx.roundRect(left, top, width, 30, 10);
          ctx.fill();
          ctx.fillStyle = "white";
          ctx.fillText(label, left + width / 2, top + 20, width - 12);
        }
      }
      ctx.restore();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = "#86e4edaa";
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
    function schedule() {
      if (visible && !document.hidden && !frame)
        frame = requestAnimationFrame(tick);
    }
    function tick(now: number) {
      frame = 0;
      const dt = Math.min(50, now - last);
      if (!target && spin && dt < 32) {
        schedule();
        return;
      }
      last = now;
      if (target) {
        const [a, b, z] = target,
          k = reduced.matches ? 1 : 1 - Math.exp(-dt / 170);
        lon += (a - lon) * k;
        lat += (b - lat) * k;
        zoom += (z - zoom) * k;
        if (Math.abs(a - lon) + Math.abs(b - lat) + Math.abs(z - zoom) < 0.005)
          target = null;
      } else if (spin) lon += dt * 0.005;
      draw();
      if (target || spin) schedule();
    }
    function stop() {
      target = null;
      spin = false;
      setPlaying(false);
    }
    function fly(a: number, b: number, z: number) {
      stop();
      target = [a + 360 * Math.round((lon - a) / 360), b, z];
      schedule();
    }
    function focus() {
      const { origin, selected } = latest.current;
      if (!origin) {
        fly(78, 18, 1);
        return;
      }
      const d = selected ?? origin;
      fly(
        (origin.lon + d.lon) / 2,
        (origin.lat + d.lat) / 2,
        selected
          ? clamp(
              1.1 / Math.max(0.01, geoDistance(coord(origin), coord(d))),
              1,
              12,
            )
          : 3,
      );
    }
    function scale(f: number) {
      stop();
      zoom = clamp(zoom * f, 0.7, 16);
      schedule();
    }
    action.current = (name) => {
      if (name === "focus") focus();
      else if (name === "spin") {
        if (spin) stop();
        else {
          stop();
          zoom = 1;
          spin = true;
          setPlaying(true);
          schedule();
        }
      } else scale(name === "in" ? 1.3 : 1 / 1.3);
    };
    if (latest.current.origin) focus();
    function down(e: PointerEvent) {
      stop();
      el.setPointerCapture(e.pointerId);
      if (!fingers.size) moved = 0;
      else moved = 20;
      fingers.set(e.pointerId, [e.clientX, e.clientY]);
    }
    function move(e: PointerEvent) {
      const prev = fingers.get(e.pointerId);
      if (!prev) return;
      const dx = e.clientX - prev[0],
        dy = e.clientY - prev[1];
      moved += Math.hypot(dx, dy);
      const other = [...fingers.entries()].find(
        ([id]) => id !== e.pointerId,
      )?.[1];
      if (other)
        scale(
          Math.hypot(e.clientX - other[0], e.clientY - other[1]) /
            Math.max(1, Math.hypot(prev[0] - other[0], prev[1] - other[1])),
        );
      else {
        lon -= (dx * 60) / Math.max(1, r);
        lat = clamp(lat + (dy * 60) / Math.max(1, r), -89, 89);
        schedule();
      }
      fingers.set(e.pointerId, [e.clientX, e.clientY]);
    }
    function up(e: PointerEvent) {
      if (!fingers.delete(e.pointerId) || moved > 6 || e.type !== "pointerup")
        return;
      const rect = el.getBoundingClientRect();
      const dist = (p: (typeof hits)[number]) =>
        Math.hypot(p.x - e.clientX + rect.left, p.y - e.clientY + rect.top);
      const hit = hits.sort((a, b) => dist(a) - dist(b))[0];
      if (hit && dist(hit) < 14) latest.current.onSelect?.(hit.id);
    }
    function wheel(e: WheelEvent) {
      if (document.activeElement !== el) {
        stop();
        return;
      }
      e.preventDefault();
      scale(Math.exp(-e.deltaY * 0.001));
    }
    function key(e: KeyboardEvent) {
      if (
        ![
          "ArrowLeft",
          "ArrowRight",
          "ArrowUp",
          "ArrowDown",
          "+",
          "-",
          "Home",
        ].includes(e.key)
      )
        return;
      e.preventDefault();
      stop();
      if (e.key === "Home") focus();
      else if (e.key.length === 1) scale(e.key === "+" ? 1.3 : 1 / 1.3);
      else {
        lon +=
          (e.key === "ArrowRight" ? 8 : e.key === "ArrowLeft" ? -8 : 0) / zoom;
        lat = clamp(
          lat +
            (e.key === "ArrowUp" ? 8 : e.key === "ArrowDown" ? -8 : 0) / zoom,
          -89,
          89,
        );
        schedule();
      }
    }
    const resize = new ResizeObserver(() => {
      w = el.clientWidth;
      h = el.clientHeight;
      const ratio = Math.min(devicePixelRatio, 2);
      el.width = w * ratio;
      el.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      schedule();
    });
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observe.observe(el);
    resize.observe(el);
    const ac = new AbortController(),
      opts = { signal: ac.signal };
    el.addEventListener("pointerdown", down, opts);
    el.addEventListener("pointermove", move, opts);
    el.addEventListener("pointerup", up, opts);
    el.addEventListener("pointercancel", up, opts);
    el.addEventListener("wheel", wheel, { ...opts, passive: false });
    el.addEventListener("keydown", key, opts);
    document.addEventListener("visibilitychange", schedule, opts);
    reduced.addEventListener("change", stop, opts);
    return () => {
      ac.abort();
      observe.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    latest.current = props;
    if (props.origin) action.current("focus");
  }, [props.selected, props.origin, props.focusKey, props.destinations]);
  useEffect(() => {
    latest.current = props;
  });
  return (
    <div className="earth-stage">
      <canvas
        ref={canvas}
        tabIndex={0}
        aria-label="Interactive globe. Drag or use arrow keys to rotate, plus and minus to zoom, Home to recenter."
      />
      <div className="earth-tools">
        {(
          [
            [
              "spin",
              playing ? "Pause rotation" : "Rotate globe",
              playing ? Pause : Play,
            ],
            ["in", "Zoom in", Plus],
            ["out", "Zoom out", Minus],
            ["focus", "Recenter", LocateFixed],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            type="button"
            key={id}
            aria-label={label}
            title={label}
            onClick={() => action.current(id)}
          >
            <Icon size={17} />
          </button>
        ))}
      </div>
    </div>
  );
}
