import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, Minus, Plus, X } from "lucide-react";

import { IconBluetooth, IconCable, IconWifi } from "@/components/icons/app.tsx";
import { DETAILS, type Detail } from "@/lib/features.ts";

// Every feature, one row each. Pick one and its panel shows beside the list on
// wide screens, or opens under the row you tapped on narrow ones.

const OVER = [
  { k: "wired", label: "Cable", icon: IconCable },
  { k: "wifi", label: "Wi-Fi", icon: IconWifi },
  { k: "bluetooth", label: "Bluetooth", icon: IconBluetooth },
] as const;

function Panel({ d, swap }: { d: Detail; swap: boolean }) {
  const Icon = d.icon;
  return (
    <div key={d.key} className={swap ? "panel-swap" : ""}>
      {/* the feature as the app draws it: an "on" tile */}
      <div className="flex flex-wrap items-end gap-6">
        <div className="flex aspect-[1/0.86] w-44 flex-col justify-between rounded-tile bg-spot p-4 text-[var(--tl-on-spot)] sm:w-52" aria-hidden="true">
          <Icon width={40} height={40} />
          <span>
            <span className="block text-xl font-semibold leading-tight">{d.title}</span>
            <span className="text-sm">On</span>
          </span>
        </div>
        <ul className="grid min-w-[12rem] flex-1 gap-2" aria-label="Which links carry it">
          {OVER.map((o) => {
            const [yes, note] = d[o.k];
            const LinkIcon = o.icon;
            return (
              <li key={o.k} className="flex items-center gap-3 border-b border-line pb-2 text-[0.9375rem] last:border-b-0">
                <LinkIcon width={20} height={20} strokeWidth={1.8} className={yes ? "text-ink" : "text-muted"} aria-hidden="true" />
                <span className={`flex-1 ${yes ? "font-semibold" : "text-muted"}`}>{o.label}</span>
                {note && <span className="text-sm text-muted">{note}</span>}
                {yes ? (
                  <Check size={18} strokeWidth={2.5} className="text-link" aria-hidden="true" />
                ) : (
                  <X size={18} strokeWidth={2.25} className="text-muted" aria-hidden="true" />
                )}
                <span className="sr-only">{yes ? "works" : "doesn't work"}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-relaxed">{d.text}</p>
    </div>
  );
}

// useLayoutEffect warns during the prerender, so it is only used in the browser
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function UseCases() {
  const [pick, setPick] = useState(0);
  const [picked, setPicked] = useState(false);
  const d = DETAILS[pick];
  // On narrow screens the panel opens under the tapped row and the one above
  // closes. Keep the tapped row where it was instead of letting it jump.
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const anchor = useRef<{ i: number; top: number } | null>(null);
  useBrowserLayoutEffect(() => {
    const a = anchor.current;
    anchor.current = null;
    const el = a && rows.current[a.i];
    if (!el) return;
    const drift = el.getBoundingClientRect().top - a.top;
    if (Math.abs(drift) > 1) window.scrollBy({ top: drift, behavior: "instant" });
  }, [pick]);

  return (
    <section id="features" className="py-16 lg:py-24">
      <div className="container">
        <div className="max-w-2xl">
          <h2 className="display-lg">What it does</h2>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <ul className="border-y-2 border-ink lg:col-span-5">
            {DETAILS.map((x, i) => {
              const Icon = x.icon;
              return (
                <li key={x.key} className="border-t border-line first:border-t-0">
                  <button
                    ref={(el) => {
                      rows.current[i] = el;
                    }}
                    type="button"
                    aria-expanded={pick === i}
                    onClick={(e) => {
                      anchor.current = { i, top: e.currentTarget.getBoundingClientRect().top };
                      setPick(i);
                      setPicked(true);
                    }}
                    className={`group flex min-h-12 w-full items-center gap-4 px-3 py-2.5 text-left transition-colors duration-150 ${
                      pick === i ? "bg-sheet" : "hover:bg-sheet"
                    }`}
                  >
                    <Icon width={22} height={22} strokeWidth={1.8} aria-hidden="true" className={`shrink-0 ${pick === i ? "text-link" : "text-muted"}`} />
                    <span
                      className={`wide flex-1 text-[1.0625rem] leading-snug ${
                        pick === i ? "font-bold text-ink" : "font-medium text-muted group-hover:text-ink"
                      }`}
                    >
                      {x.title}
                    </span>
                    <span aria-hidden="true" className="text-link lg:hidden">
                      {pick === i ? <Minus size={20} strokeWidth={2} /> : <Plus size={20} strokeWidth={2} />}
                    </span>
                    <span aria-hidden="true" className={`hidden text-link lg:block ${pick === i ? "" : "invisible"}`}>
                      <ArrowRight size={20} strokeWidth={2} />
                    </span>
                  </button>
                  {pick === i && (
                    <div className="px-1 pb-6 pt-4 lg:hidden">
                      <Panel d={x} swap={picked} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:col-span-7 lg:block" aria-live="polite">
            <Panel d={d} swap={picked} />
          </div>
        </div>
      </div>
    </section>
  );
}
