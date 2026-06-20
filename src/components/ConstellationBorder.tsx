import { useEffect, useRef, useState, useCallback } from "react";

interface ConstellationBorderProps {
  sectionId: string;
}

interface Point { x: number; y: number; }

/**
 * Draws a double-constellation border around a section.
 *
 * When the section enters the middle of the viewport the constellation
 * flickers into view; when the section leaves it flickers back out.
 *
 * Two overlapping quadrilaterals — each corner is the section's actual
 * corner translated by a small deterministic random offset.
 * Small star dots mark each vertex, and SVG lines connect them.
 */
export default function ConstellationBorder({ sectionId }: ConstellationBorderProps) {
  // 'hidden' | 'entering' | 'visible' | 'exiting'
  const [phase, setPhase] = useState<"hidden" | "entering" | "visible" | "exiting">("hidden");
  const [points, setPoints] = useState<{ a: Point[]; b: Point[] }>({ a: [], b: [] });
  const rafRef = useRef<number>(0);

  // ---- Deterministic offsets ----
  const stateRef = useRef({
    offsetsA: [] as { dx: number; dy: number }[],
    offsetsB: [] as { dx: number; dy: number }[],
  });

  if (stateRef.current.offsetsA.length === 0) {
    let seed = 0;
    for (let i = 0; i < sectionId.length; i++) seed = (seed * 31 + sectionId.charCodeAt(i)) | 0;
    const rng = mulberry32(seed);
    const gen = () => {
      const out: { dx: number; dy: number }[] = [];
      for (let i = 0; i < 4; i++) {
        out.push({
          dx: (rng() - 0.5) * 28,    // ±14px
          dy: (rng() - 0.5) * 20,    // ±10px
        });
      }
      return out;
    };
    stateRef.current.offsetsA = gen();
    stateRef.current.offsetsB = gen();
  }

  const { offsetsA, offsetsB } = stateRef.current;

  // ---- IntersectionObserver ----
  useEffect(() => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase((prev) => (prev === "hidden" || prev === "exiting" ? "entering" : prev));
        } else {
          setPhase((prev) => (prev === "visible" || prev === "entering" ? "exiting" : prev));
        }
      },
      { rootMargin: "-15% 0px -15% 0px", threshold: 0 },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [sectionId]);

  // ---- Animation end handler ----
  const onAnimEnd = useCallback(() => {
    setPhase((prev) => {
      if (prev === "entering") return "visible";
      if (prev === "exiting") return "hidden";
      return prev;
    });
  }, []);

  // ---- RAF: bounding rect → corner points ----
  useEffect(() => {
    if (phase === "hidden") return;

    function tick() {
      rafRef.current = requestAnimationFrame(tick);

      const el = document.getElementById(sectionId);
      if (!el) return;
      const r = el.getBoundingClientRect();

      // Inset to match the old glass-pane width (~960px max, centered)
      const paneWidth = Math.min(920, window.innerWidth - 48);
      const paneLeft  = (window.innerWidth - paneWidth) / 2;
      const paneRight = paneLeft + paneWidth;

      const corners: Point[] = [
        { x: paneLeft,  y: r.top    },
        { x: paneRight, y: r.top    },
        { x: paneRight, y: r.bottom },
        { x: paneLeft,  y: r.bottom },
      ];

      const apply = (offsets: { dx: number; dy: number }[]) =>
        corners.map((c, i) => ({
          x: c.x + offsets[i].dx,
          y: c.y + offsets[i].dy,
        }));

      setPoints({ a: apply(offsetsA), b: apply(offsetsB) });
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase, sectionId, offsetsA, offsetsB]);

  if (phase === "hidden" || points.a.length === 0) return null;

  // ---- Pick CSS animation class ----
  const animClass =
    phase === "entering" ? "const-flicker-in" : phase === "exiting" ? "const-fade-out" : "";

  const drawQuad = (pts: Point[], key: string, opacity: number, size: number) => {
    const lines = [
      { x1: pts[0].x, y1: pts[0].y, x2: pts[1].x, y2: pts[1].y },
      { x1: pts[1].x, y1: pts[1].y, x2: pts[2].x, y2: pts[2].y },
      { x1: pts[2].x, y1: pts[2].y, x2: pts[3].x, y2: pts[3].y },
      { x1: pts[3].x, y1: pts[3].y, x2: pts[0].x, y2: pts[0].y },
    ];
    return (
      <g key={key}>
        {lines.map((l, i) => (
          <line
            key={`l-${i}`}
            x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke="#A78BFA"
            strokeWidth="1.3"
            strokeOpacity={opacity}
          />
        ))}
        {pts.map((p, i) => (
          <circle
            key={`s-${i}`}
            cx={p.x} cy={p.y}
            r={size}
            fill="#C4B5FD"
            fillOpacity={opacity + 0.15}
            style={{ filter: `blur(${size * 0.7}px)` }}
          />
        ))}
      </g>
    );
  };

  return (
    <svg
      className={`fixed inset-0 z-15 pointer-events-none ${animClass}`}
      width="100%"
      height="100%"
      onAnimationEnd={onAnimEnd}
    >
      {drawQuad(points.a, "a", 0.55, 1.5)}
      {drawQuad(points.b, "b", 0.35, 1.1)}
    </svg>
  );
}

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
