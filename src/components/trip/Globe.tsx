"use client";
import { Globe2, TrainFront } from "lucide-react";
import type { Props } from "./Earth";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Landscape } from "../home/Landscape";
export const Globe = dynamic(() => import("./TravelGlobe"), {
  ssr: false,
  loading: () => (
    <div className="earth-stage" role="status" aria-label="Loading globe" />
  ),
});
export function HeroGlobe(props: Props) {
  const [rail, setRail] = useState(false);
  return (
    <div className="hero-earth" data-view={rail ? "rail" : "globe"}>
      <button type="button" className="scene-switch" onClick={() => setRail(!rail)}
        aria-label={rail ? 'Show globe' : 'Show train illustration'} title={rail ? 'Show globe' : 'Show train illustration'}>
        {rail ? <Globe2 size={18} /> : <TrainFront size={18} />}
      </button>
      {rail ? <Landscape /> : <Globe hero {...props} />}
    </div>
  );
}
