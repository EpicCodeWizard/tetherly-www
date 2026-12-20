import { IconBluetooth, IconCable, IconWifi } from "@/components/icons/app.tsx";
import { TESTFLIGHT } from "@/lib/links.ts";

// The only real sequence on the page, so the only numbers. Each figure is a
// piece of the app's setup screen (windows/Pairing.tsx): the code to scan, the
// checklist it runs, and the status bar it ends on.

// A stand-in QR pattern: the three corner squares and seeded noise. It doesn't scan.
function qrCells(n: number, seed: number) {
  const cells: [number, number][] = [];
  let s = seed;
  const rand = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  const finder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (finder(x, y)) continue;
      if (rand() > 0.52) cells.push([x, y]);
    }
  }
  return cells;
}
const N = 25;
const CELLS = qrCells(N, 7);

function Finder({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0.5" y="0.5" width="6" height="6" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x="2" y="2" width="3" height="3" fill="currentColor" />
    </g>
  );
}

function SetupCode() {
  return (
    <div className="w-full max-w-[20rem] overflow-hidden rounded-panel border border-line bg-sheet">
      <p className="bg-spot px-4 py-2 text-sm font-semibold text-[var(--tl-on-spot)]">Set up your iPhone</p>
      <div className="flex items-center gap-4 p-4">
        <svg
          viewBox={`-1 -1 ${N + 2} ${N + 2}`}
          className="h-28 w-28 shrink-0 rounded-cell bg-white p-1 text-[#15181d]"
          role="img"
          aria-label="A sample setup code (not a real one)"
        >
          <Finder x={0} y={0} />
          <Finder x={N - 7} y={0} />
          <Finder x={0} y={N - 7} />
          {CELLS.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
          ))}
        </svg>
        <div className="min-w-0 text-sm leading-snug">
          <p className="font-semibold">Scan the code</p>
          <p className="mt-1 text-muted">Tap the Tetherly link that appears.</p>
        </div>
      </div>
    </div>
  );
}

// a few of the real setup steps, part way through
const STEPS: { t: string; s: "done" | "running" | "needs" }[] = [
  { t: "Bluetooth pairing", s: "done" },
  { t: "Notifications access", s: "done" },
  { t: "Data link", s: "done" },
  { t: "Keyboard and mouse", s: "running" },
  { t: "Contacts sync", s: "needs" },
];
const STATE = { done: "Done", running: "In progress", needs: "Approve on your iPhone" };

function Checklist() {
  return (
    <ul className="w-full max-w-[20rem] divide-y divide-line overflow-hidden rounded-panel border border-line bg-sheet text-sm" aria-label="Setup steps, part way through">
      {STEPS.map((x) => (
        <li key={x.t} className="flex items-center gap-3 px-4 py-2.5">
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${
              x.s === "done" ? "bg-[var(--tl-live)]" : x.s === "running" ? "border-2 border-spot" : "bg-[#ff9f0a]"
            }`}
          />
          <span className="flex-1 font-medium">{x.t}</span>
          <span className={`text-right ${x.s === "needs" ? "font-semibold text-ink" : "text-muted"}`}>{STATE[x.s]}</span>
        </li>
      ))}
    </ul>
  );
}

const CHIPS = [
  { label: "Wired", state: "In use", icon: IconCable, cls: "bg-spot shadow-[inset_0_0_0_2px_var(--tl-chip-ring)]" },
  { label: "Bluetooth", state: "Connected", icon: IconBluetooth, cls: "bg-[var(--tl-chip)] shadow-[inset_0_0_0_1px_var(--tl-chip-line)]" },
  { label: "Wi-Fi", state: "Connected", icon: IconWifi, cls: "bg-[var(--tl-chip)] shadow-[inset_0_0_0_1px_var(--tl-chip-line)]" },
];

function LinkChips() {
  return (
    <ul className="flex w-full max-w-[20rem] flex-col gap-2" aria-label="The three links, with the cable in use">
      {CHIPS.map((c) => {
        const Icon = c.icon;
        return (
          <li key={c.label} className={`flex min-h-12 items-center gap-3 rounded-panel px-4 text-white ${c.cls}`}>
            <Icon width={20} height={20} strokeWidth={1.8} aria-hidden="true" />
            <span className="flex-1 font-semibold">{c.label}</span>
            <span className="text-sm text-[var(--tl-chip-soft)]">{c.state}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Step({ n, t, children, figure, note }: { n: number; t: string; children: React.ReactNode; figure: React.ReactNode; note?: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 md:flex md:flex-col">
      <div className="col-start-2 row-start-2 mt-5 flex min-w-0 items-start md:order-3 md:mt-8 md:min-h-[12rem]">
        {figure}
      </div>
      {note && <p className="small-print col-start-2 row-start-3 mt-3 max-w-[36ch] md:order-4">{note}</p>}
      <span
        className="condensed row-span-2 text-[4rem] font-extrabold leading-[0.8] text-link md:text-[5.5rem]"
        aria-hidden="true"
      >
        {n}
      </span>
      <div className="col-start-2 row-start-1 md:mt-4">
        <h3 className="wide text-xl font-bold leading-tight">
          <span className="sr-only">Step {n}. </span>
          {t}
        </h3>
        <div className="mt-2 max-w-[36ch] leading-relaxed text-muted">{children}</div>
      </div>
    </li>
  );
}

export default function ConnectFlow() {
  return (
    <section id="how" className="py-16 lg:py-24">
      <div className="container">
        <h2 className="display-lg">Setup</h2>

        <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10 lg:gap-14">
          <Step
            n={1}
            t="Scan the code"
            figure={<SetupCode />}
            note={
              <>
                Install the iPhone app from{" "}
                <a className="u-link" href={TESTFLIGHT} target="_blank" rel="noopener noreferrer">
                  TestFlight
                </a>{" "}
                first.
              </>
            }
          >
            Open Tetherly on the PC and scan its code with the iPhone camera.
          </Step>

          <Step n={2} t="Approve on the iPhone" figure={<Checklist />}>
            Setup runs through its steps on its own. Tap Allow when the iPhone asks.
          </Step>

          <Step n={3} t="Use any link" figure={<LinkChips />}>
            Tetherly works over the cable, Wi-Fi or Bluetooth. Supports syncing notifications, calls, files, and more.
          </Step>
        </ol>
      </div>
    </section>
  );
}
