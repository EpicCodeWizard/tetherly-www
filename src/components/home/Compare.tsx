import { Check, X } from "lucide-react";

import { IconBluetooth, IconCable, IconWifi } from "@/components/icons/app.tsx";
import { DETAILS, type Over } from "@/lib/features.ts";

// Which link carries which feature, from the app's feature gate
// (src-tauri/src/featuregate.rs). A check or an X; anything that needs
// explaining gets a short note under the mark.
const COLS = [
  { k: "wired", label: "Cable", icon: IconCable },
  { k: "wifi", label: "Wi-Fi", icon: IconWifi },
  { k: "bluetooth", label: "Bluetooth", icon: IconBluetooth },
] as const;

function Mark({ v: [yes, note] }: { v: Over }) {
  return (
    <span className="flex flex-col items-center gap-1 text-center">
      {yes ? (
        <Check size={18} strokeWidth={2.75} className="text-link" aria-hidden="true" />
      ) : (
        <X size={18} strokeWidth={2.25} className="text-muted" aria-hidden="true" />
      )}
      <span className="sr-only">{yes ? "Yes" : "No"}</span>
      {note && <span className="text-xs leading-tight text-muted">{note}</span>}
    </span>
  );
}

export default function Compare() {
  return (
    <section id="links" className="bg-surface py-16 lg:py-24">
      <div className="container">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2 className="display-lg lg:col-span-7">Which link does what</h2>
          <p className="lede lg:col-span-5">
            Tetherly uses the fastest link it has: the cable, then Wi-Fi, then Bluetooth. Each
            feature runs on the links it can use.
          </p>
        </div>

        <div className="relative mt-10 overflow-x-auto md:mt-12">
          {/* ruled like a printed table: heavy top and bottom rules, hairlines between */}
          <table className="w-full min-w-[20rem] border-collapse border-y-2 border-ink">
            <caption className="sr-only">Which features work over the cable, Wi-Fi and Bluetooth</caption>
            <thead>
              <tr className="border-b-[1.5px] border-ink text-[0.9375rem]">
                <th scope="col" className="py-3 pr-4 text-left font-medium">
                  <span className="sr-only">Feature</span>
                </th>
                {COLS.map((c) => {
                  const Icon = c.icon;
                  return (
                    <th key={c.k} scope="col" className="wide w-[22%] px-2 py-3 text-center font-semibold">
                      <span className="inline-flex flex-col items-center gap-1 sm:flex-row sm:gap-2">
                        <Icon width={18} height={18} strokeWidth={1.8} aria-hidden="true" />
                        {c.label}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {DETAILS.map((r) => (
                <tr key={r.key} className="border-b border-line last:border-b-0">
                  <th scope="row" className="py-3 pr-4 text-left font-medium">{r.title}</th>
                  {COLS.map((c) => (
                    <td key={c.k} className="px-2 py-3 text-center align-middle">
                      <Mark v={r[c.k]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="small-print mt-6 max-w-3xl">
          Over the cable or Wi-Fi alone, the Phone window shows your contacts but can't
          place calls; calls need Bluetooth. A feature that needs a link you don't have moves to
          Unavailable in the app, with the reason, and comes back when the link does.
        </p>
      </div>
    </section>
  );
}
