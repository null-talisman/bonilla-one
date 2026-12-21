import { useEffect, useRef, useState } from "react";
import { ARM_DOWN, BODY, PAD, PALETTE, WAVE, type Layer } from "../sprite";

const WAVE_MS = 1200;

function Pixels({ layer, className }: { layer: Layer; className?: string }) {
  return (
    <g className={className}>
      {layer.rows.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "." ? null : (
            <rect
              key={`${x}-${y}`}
              x={layer.x + x + PAD}
              y={layer.y + y}
              width={1}
              height={1}
              fill={PALETTE[cell]}
            />
          ),
        ),
      )}
    </g>
  );
}

export function Sprite() {
  const [waving, setWaving] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const wave = () => {
    window.clearTimeout(timer.current);
    setWaving(true);
    timer.current = window.setTimeout(() => setWaving(false), WAVE_MS);
  };

  return (
    <button
      type="button"
      className={waving ? "sprite waving" : "sprite"}
      onClick={wave}
      aria-label="Wave hello"
    >
      <svg
        viewBox={`0 0 ${BODY[0].length + PAD * 2} ${BODY.length}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <Pixels layer={{ x: 0, y: 0, rows: BODY }} />
        <Pixels layer={ARM_DOWN} className="arm-down" />
        {WAVE.map((layer, index) => (
          <Pixels key={index} layer={layer} className={`wave wave-${index}`} />
        ))}
      </svg>
    </button>
  );
}
