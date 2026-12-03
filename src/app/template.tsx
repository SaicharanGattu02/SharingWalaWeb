/**
 * Short fade-and-rise between pages. Next.js re-mounts templates on every
 * navigation, so this CSS animation replays each time — and because it is
 * plain CSS, pages are visible immediately on first load, before JavaScript
 * runs. Reduced-motion users get no movement (see globals.css).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="anim-page">{children}</div>;
}
