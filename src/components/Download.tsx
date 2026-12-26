import { useEffect, useRef, useState } from "react";
import { Github, X } from "lucide-react";

import { siApple } from "simple-icons";

import SendToComputer from "@/components/home/SendToComputer.tsx";

import { IOS_REPO, REPO } from "@/lib/links.ts";
const SETUP_EXE = `${REPO}/releases/latest/download/Tetherly_x64-setup.exe`;

const WIN_REQ = [
  "Windows 10 version 1809 (the October 2018 update) or newer, or Windows 11, 64-bit",
  "Bluetooth for best feature support (notifications, media, calls and remote control)",
];
const IOS_REQ = ["iOS 17 or later (iPhone XR, XS, SE 2nd generation and newer)"];

// white on the card's blue bar: both draw in currentColor
function WindowsLogo() {
  return (
    <svg viewBox="0 0 88 88" width={22} height={22} fill="currentColor" aria-hidden="true">
      <path d="M0 12.402l35.687-4.86.016 34.423-35.67.203zm35.67 33.529l.028 34.453L.028 75.48.026 45.7zm4.326-39.025L87.314 0v41.527l-47.318.376zm47.329 39.349l-.011 41.34-47.318-6.678-.066-34.739z" />
    </svg>
  );
}

function AppleLogo() {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" aria-hidden="true">
      <path d={siApple.path} />
    </svg>
  );
}

// A window with the app's blue title bar; the platform name sits in the bar.
function Card({ icon, name, requires, children }: { icon: React.ReactNode; name: string; requires: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-panel border border-line bg-sheet">
      <h3 className="wide flex flex-wrap items-center gap-x-3 gap-y-1 bg-spot px-6 py-3 text-xl font-bold text-[var(--tl-on-spot)] sm:px-8">
        {icon}
        {name}
      </h3>
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold">Requires</p>
          <ul className="mt-1 space-y-1 text-[0.9375rem] text-muted">
            {requires.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">{children}</div>
      </div>
    </div>
  );
}

// shown after the .exe link is clicked: the installer isn't code-signed yet
function Notice({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby="download-notice-title"
      className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-panel border border-line bg-sheet p-6 text-[0.9375rem] leading-relaxed text-ink backdrop:bg-black/60 sm:p-8"
      onClose={onClose}
      // a click on the backdrop lands on the dialog element itself
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 id="download-notice-title" className="wide text-lg font-bold">{title}</h3>
        <button
          aria-label="Close"
          className="-mr-2 -mt-2 inline-flex h-11 w-11 items-center justify-center rounded-control text-muted transition-colors hover:text-ink"
          onClick={onClose}
          type="button"
        >
          <X size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
      <div className="mt-2 space-y-3 text-muted [&_b]:font-medium [&_b]:text-ink">{children}</div>
      <button className="btn-solid mt-6 min-h-12 w-full px-6 text-base" onClick={onClose} type="button">
        Got it
      </button>
    </dialog>
  );
}

export default function Download() {
  const [showWindowsNotice, setShowWindowsNotice] = useState(false);
  return (
    <section className="py-16 lg:py-24" id="download">
      <div className="container">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="display-lg">Download Tetherly</h2>
          </div>
        </div>

        {/* phones: the button below is for the PC */}
        <SendToComputer className="mt-8" />

        <div className="mt-12 grid gap-6">
          <Card
            icon={<WindowsLogo />}
            name="Windows"
            requires={WIN_REQ}
          >
            <a className="btn-solid min-h-12 w-full px-6 text-base" href={SETUP_EXE} onClick={() => setShowWindowsNotice(true)}>
              Download .exe (64-bit)
            </a>
          </Card>

          <Notice open={showWindowsNotice} title="Your download is starting" onClose={() => setShowWindowsNotice(false)}>
            <p>
              The installer isn't code-signed yet, so when you run it Windows SmartScreen may show a
              blue <b>"Windows protected your PC"</b> box. To run it anyway:
            </p>
            <ol className="list-inside list-decimal space-y-1">
              <li>
                Click <b>More info</b> on that box.
              </li>
              <li>
                Click <b>Run anyway</b> at the bottom.
              </li>
            </ol>
            <p>
              If your browser holds the <b>.exe</b> download, choose <b>Keep</b>. In Edge or Chrome
              that option is under the <b>⋯</b> menu next to the download.
            </p>
            <p>
              This is how Windows treats any unsigned app. It doesn't mean the app is unsafe, and the
              warnings will stop once the builds are signed.
            </p>
          </Notice>

          <Card
            icon={<AppleLogo />}
            name="iPhone"
            requires={IOS_REQ}
          >
            <div className="flex gap-3">
              <span
                className="btn-line pointer-events-none min-h-12 flex-1 whitespace-nowrap px-4 text-base opacity-60 sm:px-6"
                aria-disabled="true"
              >
                TestFlight coming soon
              </span>
              <a
                className="btn-line min-h-12 gap-2 px-5 text-base"
                href={IOS_REPO}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="tetherly-ios on Github"
              >
                <Github size={18} strokeWidth={1.75} aria-hidden="true" />
                Github
              </a>
            </div>
          </Card>
        </div>

        <p className="mt-10 text-[0.9375rem] text-muted">
          Tetherly is free and open source under the AGPL-3.0. The Windows app is written in Rust
          with Tauri, and the iPhone app in Swift and SwiftUI. Both are on Github:{" "}
          <a href={REPO} className="u-link" target="_blank" rel="noopener noreferrer">
            tetherly
          </a>{" "}
          and{" "}
          <a href={IOS_REPO} className="u-link" target="_blank" rel="noopener noreferrer">
            tetherly-ios
          </a>
          .
        </p>
      </div>
    </section>
  );
}
