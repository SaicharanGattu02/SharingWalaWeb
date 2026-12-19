"use client";
import { Globe2, TrainFront, ArrowDown } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Landscape } from "../home/Landscape";
export const Globe = dynamic(() => import("./TravelGlobe"), {
  ssr: false,
  loading: () => (
    <div className="earth-stage" role="status" aria-label="Loading globe" />
  ),
});
export function HeroGlobe() {
  const [rail, setRail] = useState(false);
  return (
    <div className="hero-earth" data-view={rail ? "rail" : "globe"}>
      <div className="map-switch" role="group" aria-label="Travel illustration">
        <button type="button" aria-pressed={!rail} onClick={() => setRail(false)}>
          <Globe2 size={15} /> Globe
        </button>
        <button type="button" aria-pressed={rail} onClick={() => setRail(true)}>
          <TrainFront size={15} /> Train
        </button>
      </div>
      {rail ? <Landscape /> : <Globe hero />}
      <a href="#plan" className="map-plan">Plan a trip <ArrowDown size={15} /></a>
    </div>
  );
}
