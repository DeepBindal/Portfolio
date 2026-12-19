import React from "react";

// Fine film grain, inlined so there is no extra asset to load.
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const FADE_MASK =
  "radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 100%)";

function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05070f]"
    >
      {/* Colored glows, matching the cyan/blue accent used across the site */}
      <div className="absolute -top-40 left-1/2 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute top-1/3 -right-48 h-[30rem] w-[30rem] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-indigo-600/15 blur-[120px]" />

      {/* Fine grid that fades out toward the edges */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:56px_56px]"
        style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }}
      />

      {/* Grain keeps the gradients from banding and adds texture */}
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </div>
  );
}

export default Background;