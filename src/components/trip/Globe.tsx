"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Landscape } from "../home/Landscape";
export const Globe = dynamic(() => import("./Earth"), {
  ssr: false,
  loading: () => (
    <div className="earth-stage" role="status" aria-label="Loading globe" />
  ),
});
export function HeroGlobe() {
  const [rail, setRail] = useState(false);
  return (
    <div className="hero-earth">
      {rail ? <Landscape /> : <Globe />}
      <button
        type="button"
        className="earth-view"
        onClick={() => setRail(!rail)}
      >
        {rail ? "Globe" : "Train view"}
      </button>
    </div>
  );
}
