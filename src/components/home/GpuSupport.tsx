import { useState } from "react";

// The hardware acceleration setting and the graphics it can use, from the app's
// gpu crate (crates/gpu/docs/API.md) and en.json settings.hwAccel. Every GPU job
// has a CPU fallback; the setting picks Auto, GPU only or CPU only.
type Status = "gpu" | "cpu" | "no";

const ROWS: { gpu: string; api: string; auto: Status; only: Status }[] = [
  { gpu: "NVIDIA", api: "NVDEC", auto: "gpu", only: "gpu" },
  { gpu: "AMD", api: "AMD's own decoder", auto: "gpu", only: "gpu" },
  { gpu: "Intel", api: "Intel's own decoder", auto: "gpu", only: "gpu" },
  { gpu: "Any other GPU", api: "Direct3D 11 video (DXVA)", auto: "gpu", only: "gpu" },
  { gpu: "No GPU that can", api: "FFmpeg, on the processor", auto: "cpu", only: "no" },
];

const LABEL: Record<Status, string> = { gpu: "On the GPU", cpu: "On the CPU", no: "Off" };
const MARK: Record<Status, string> = { gpu: "bg-spot", cpu: "border-2 border-spot", no: "border-2 border-muted" };

const MODES = [
  { id: "auto", label: "Auto", text: "The GPU, and the CPU when no GPU can." },
  { id: "gpu", label: "GPU", text: "Only the GPU. A feature that needs it and finds none won't start." },
  { id: "cpu", label: "CPU", text: "Only the processor, with FFmpeg. Slower, but it runs anywhere." },
] as const;

function Cell({ s }: { s: Status }) {
  return (
    <td className="h-16 whitespace-nowrap px-2 sm:px-4">
      <span className={`inline-flex items-center gap-2 text-sm sm:gap-3 sm:text-[0.9375rem] ${s === "no" ? "text-muted" : "text-ink"}`}>
        <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-[3px] ${MARK[s]}`} />
        {LABEL[s]}
      </span>
    </td>
  );
}

export default function GpuSupport() {
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("auto");
  const m = MODES.find((x) => x.id === mode)!;
  return (
    <section id="gpu" className="py-16 lg:py-24">
      <div className="container">
        <h2 className="display-lg">GPU support</h2>
        <p className="lede mt-3 max-w-2xl">
          The mirrored screen, AirPlay and the Photos window decode on the graphics chip when there is one.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* the setting as it is in the app, set in a window with the app's blue title bar */}
          <div className="min-w-0 self-start overflow-hidden rounded-panel border border-line bg-sheet lg:col-span-4">
            <p className="bg-spot px-4 py-2 text-sm font-semibold text-[var(--tl-on-spot)]">Settings</p>
            <div className="p-6">
              <p id="hw-label" className="wide text-lg font-bold">Hardware acceleration</p>
              <div
                role="radiogroup"
                aria-labelledby="hw-label"
                className="mt-4 grid grid-cols-3 gap-1 rounded-panel bg-[var(--tl-tile)] p-1"
                onKeyDown={(e) => {
                  const i = MODES.findIndex((x) => x.id === mode);
                  const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const next = MODES[(i + d + MODES.length) % MODES.length];
                  setMode(next.id);
                  (e.currentTarget.querySelector(`[data-id="${next.id}"]`) as HTMLElement | null)?.focus();
                }}
              >
                {MODES.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    role="radio"
                    data-id={x.id}
                    aria-checked={mode === x.id}
                    tabIndex={mode === x.id ? 0 : -1}
                    onClick={() => setMode(x.id)}
                    className={`min-h-11 rounded-control text-[0.9375rem] font-semibold transition-colors duration-150 ${
                      mode === x.id ? "bg-spot text-[var(--tl-on-spot)] focus-visible:bg-spot" : "text-muted hover:text-ink"
                    }`}
                  >
                    {x.label}
                  </button>
                ))}
              </div>
              <p className="mt-4 min-h-[3em] text-[0.9375rem] leading-relaxed" aria-live="polite">
                {m.text}
              </p>
              <p className="small-print mt-2">Features pick up a change when they start.</p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <h3 className="wide text-xl font-bold">Graphics chips</h3>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[20rem] border-collapse border-y-2 border-ink text-left">
                <caption className="sr-only">Where video and images are decoded, by graphics chip and setting</caption>
                <thead>
                  <tr className="border-b-[1.5px] border-ink text-[0.9375rem]">
                    <th scope="col" className="wide px-2 py-3 font-semibold sm:px-4">Graphics</th>
                    <th scope="col" className="wide px-2 py-3 font-semibold sm:px-4">Auto</th>
                    <th scope="col" className="wide px-2 py-3 font-semibold sm:px-4">GPU</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.gpu} className="border-b border-line last:border-b-0">
                      <th scope="row" className="h-16 px-2 py-2 font-normal sm:px-4">
                        <span className="font-semibold">{r.gpu}</span>
                        <span className="small-print block leading-snug">{r.api}</span>
                      </th>
                      <Cell s={r.auto} />
                      <Cell s={r.only} />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
