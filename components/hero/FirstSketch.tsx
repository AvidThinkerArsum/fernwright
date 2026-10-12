import type { Drawing } from "@/lib/useLinework";
import { LABEL_BAND, SIDE_PAD } from "./model";
import { lineDelay, plotStrokes } from "./Scene";

export type Sketch = Pick<Drawing, "outW" | "outH" | "strokes" | "lines">;

/**
 * The hero drawing as plain SVG in the static HTML, so the sheet starts plotting on first
 * paint instead of waiting for scripts, a fetch and a layout pass. It sits where the scene
 * will put the photo (fitted inside the label bands on desktop, cropped to the window on a
 * phone); once the scene has measured itself it takes over and this is no longer rendered.
 */
export function FirstSketch({ sketch, mobile }: { sketch: Sketch; mobile: boolean }) {
  const { outW: W, outH: H } = sketch;
  const strokes = plotStrokes(sketch.strokes, W);
  // Viewbox units per screen pixel at a typical size (the scene recomputes it exactly). Strokes
  // can't use non-scaling-stroke here: it would size the pathLength=1 plot dashes in pixels.
  const u = mobile ? 5.4 : 3.4;
  return (
    <div aria-hidden className="pointer-events-none absolute" style={mobile ? { inset: 0 } : { inset: `${LABEL_BAND}px ${SIDE_PAD}px` }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio={mobile ? "xMidYMid slice" : "xMidYMid meet"} className="block h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {sketch.lines.map((l, i) => (
          <line
            key={`c${i}`}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke="#202326"
            strokeOpacity={0.26}
            strokeWidth={0.7 * u}
            pathLength={1}
            className="plot"
            style={{ "--delay": `${lineDelay(i)}s`, "--dur": "0.7s" } as React.CSSProperties}
          />
        ))}
        {strokes.map((s, i) => (
          <path
            key={i}
            d={s.d}
            stroke="#202326"
            strokeOpacity={s.o}
            strokeWidth={s.w * u}
            pathLength={1}
            className="plot"
            style={{ "--delay": `${s.delay.toFixed(3)}s`, "--dur": `${s.dur.toFixed(3)}s` } as React.CSSProperties}
          />
        ))}
      </svg>
    </div>
  );
}
