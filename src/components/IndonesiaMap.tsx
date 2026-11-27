import { Link } from "@tanstack/react-router";
import { Minus, Plus, RotateCcw, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import geo from "@/data/provinces.json";
import type { Issue } from "@/data/types";
import { CATEGORY_LABEL } from "@/data/types";
import { CATEGORY_FILL, StatusBadge } from "./Badges";

const W = geo.width;
const H = geo.height;
const TX = geo.translate[0]!;
const TY = geo.translate[1]!;
const S = geo.scale;
const MIN = 1;
const MAX = 8;

export function project([lon, lat]: [number, number]): [number, number] {
  const l = (lon * Math.PI) / 180;
  const p = (lat * Math.PI) / 180;
  return [TX + S * l, TY - S * Math.log(Math.tan(Math.PI / 4 + p / 2))];
}

interface View { k: number; x: number; y: number }
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

interface Props {
  issues: Issue[];
  selectedProvince: string | null;
  onSelectProvince: (p: string | null) => void;
}

export function IndonesiaMap({ issues, selectedProvince, onSelectProvince }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [view, setView] = useState<View>({ k: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  viewRef.current = view;
  const [hover, setHover] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const drag = useRef<{ sx: number; sy: number; vx: number; vy: number; moved: boolean } | null>(null);

  const affected = useMemo(() => new Map(issues.flatMap((i) => i.provinces.map((p) => [p, i.category] as const))), [issues]);

  const toSvg = useCallback((clientX: number, clientY: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    return [((clientX - r.left) / r.width) * W, ((clientY - r.top) / r.height) * H] as const;
  }, []);

  const zoomAt = useCallback((next: number, px: number, py: number) => {
    setView((v) => {
      const k = clamp(next, MIN, MAX);
      const f = k / v.k;
      return { k, x: px - (px - v.x) * f, y: py - (py - v.y) * f };
    });
  }, []);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      const [px, py] = toSvg(e.clientX, e.clientY);
      zoomAt(viewRef.current.k * Math.exp(-dy * 0.002), px, py);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [toSvg, zoomAt]);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const r = svgRef.current!.getBoundingClientRect();
    const dx = ((e.clientX - d.sx) / r.width) * W;
    const dy = ((e.clientY - d.sy) / r.height) * H;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 4) {
      d.moved = true;
      (e.currentTarget as Element).setPointerCapture(e.pointerId);
    }
    if (d.moved) setView((v) => ({ ...v, x: d.vx + dx, y: d.vy + dy }));
  };
  const onPointerUp = () => {
    setTimeout(() => (drag.current = null), 0);
  };
  const wasDrag = () => drag.current?.moved === true;

  const clusters = useMemo(() => {
    const pts = issues.map((i) => {
      const [mx, my] = project(i.coords);
      return { issue: i, x: view.x + mx * view.k, y: view.y + my * view.k };
    });
    const out: { x: number; y: number; items: Issue[] }[] = [];
    for (const p of pts) {
      const c = out.find((o) => Math.hypot(o.x - p.x, o.y - p.y) < 22);
      if (c) {
        c.items.push(p.issue);
        c.x = (c.x * (c.items.length - 1) + p.x) / c.items.length;
        c.y = (c.y * (c.items.length - 1) + p.y) / c.items.length;
      } else out.push({ x: p.x, y: p.y, items: [p.issue] });
    }
    return out;
  }, [issues, view]);

  const previewIssue = issues.find((i) => i.id === preview);
  const previewPos = previewIssue
    ? (() => { const [mx, my] = project(previewIssue.coords); return { x: view.x + mx * view.k, y: view.y + my * view.k }; })()
    : null;

  useEffect(() => { if (preview && !previewIssue) setPreview(null); }, [preview, previewIssue]);

  const reset = () => { setView({ k: 1, x: 0, y: 0 }); setPreview(null); onSelectProvince(null); };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-sea shadow-soft">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full touch-none select-none cursor-grab active:cursor-grabbing"
        role="img"
        aria-label="Peta interaktif provinsi Indonesia"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
          {geo.provinces.map((p) => {
            const sel = selectedProvince === p.name;
            const cat = affected.get(p.name);
            const fill = sel ? "fill-brand-red" : cat ? `${CATEGORY_FILL[cat]} opacity-60` : hover === p.name ? "fill-land-hover" : "fill-land";
            return (
              <path
                key={p.name}
                d={p.d}
                className={`${fill} stroke-card transition-colors cursor-pointer hover:opacity-90`}
                strokeWidth={0.6 / view.k}
                onMouseEnter={() => setHover(p.name)}
                onMouseLeave={() => setHover(null)}
                onClick={() => { if (!wasDrag()) onSelectProvince(sel ? null : p.name); }}
              >
                <title>{p.name}</title>
              </path>
            );
          })}
        </g>
        {clusters.map((c, idx) => {
          const single = c.items.length === 1;
          const first = c.items[0]!;
          return (
            <g
              key={idx}
              transform={`translate(${c.x} ${c.y})`}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={single ? `Isu: ${first.headline}` : `${c.items.length} isu berdekatan, klik untuk memperbesar`}
              onClick={(e) => {
                e.stopPropagation();
                if (wasDrag()) return;
                if (single) setPreview(first.id);
                else zoomAt(viewRef.current.k * 2, c.x, c.y);
              }}
              onKeyDown={(e) => { if (e.key === "Enter") { single ? setPreview(first.id) : zoomAt(viewRef.current.k * 2, c.x, c.y); } }}
            >
              <circle r={single ? 13 : 16} className="fill-brand-red opacity-25 animate-ping" style={{ transformOrigin: "center", animationDuration: "2.4s" }} />
              <circle r={single ? 9 : 13} className={single ? "fill-brand-red stroke-card" : "fill-navy stroke-card"} strokeWidth={2.5} />
              {!single && <text textAnchor="middle" dy="4" className="fill-primary-foreground text-[11px] font-bold">{c.items.length}</text>}
            </g>
          );
        })}
      </svg>

      {previewIssue && previewPos && (
        <div
          className="absolute z-10 w-64 -translate-x-1/2 rounded-2xl border border-border bg-card p-4 shadow-lift"
          style={{ left: `${clamp((previewPos.x / W) * 100, 15, 85)}%`, top: `${clamp((previewPos.y / H) * 100, 5, 55)}%`, marginTop: 16 }}
        >
          <button className="absolute right-2 top-2 rounded-full p-1 hover:bg-muted" onClick={() => setPreview(null)} aria-label="Tutup pratinjau"><X className="h-4 w-4" /></button>
          <p className="text-xs font-semibold text-brand-red">{CATEGORY_LABEL[previewIssue.category]}</p>
          <Link to="/isu/$id" params={{ id: previewIssue.id }} className="mt-1 block font-display font-bold leading-snug hover:text-brand-red">
            {previewIssue.headline}
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">{previewIssue.locationLabel}</p>
          <div className="mt-2 flex items-center justify-between">
            <StatusBadge s={previewIssue.status} />
            <Link to="/isu/$id" params={{ id: previewIssue.id }} className="text-xs font-bold text-brand-red">Baca →</Link>
          </div>
        </div>
      )}

      <div className="absolute right-3 top-3 flex flex-col gap-1.5">
        <MapBtn label="Perbesar" onClick={() => zoomAt(view.k * 1.5, W / 2, H / 2)}><Plus className="h-4 w-4" /></MapBtn>
        <MapBtn label="Perkecil" onClick={() => zoomAt(view.k / 1.5, W / 2, H / 2)}><Minus className="h-4 w-4" /></MapBtn>
        <MapBtn label="Reset peta" onClick={reset}><RotateCcw className="h-4 w-4" /></MapBtn>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-2 text-[11px] font-medium">
        {selectedProvince && (
          <button
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-brand-red px-3 py-1 font-bold text-accent-foreground"
            onClick={() => onSelectProvince(null)}
          >
            {selectedProvince} <X className="h-3 w-3" />
          </button>
        )}
        <span className="rounded-full bg-card/90 px-3 py-1">Seret untuk geser · scroll/cubit untuk zoom · klik provinsi untuk memfilter</span>
      </div>
    </div>
  );
}

function MapBtn({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-card shadow-soft hover:bg-muted">
      {children}
    </button>
  );
}
