import windowsLogo from "@/assets/logo/windows.svg";
import logo from "@/assets/logo/tetherly.svg";
import SendToComputer from "@/components/home/SendToComputer.tsx";

import { IOS_REPO, REPO, TESTFLIGHT } from "@/lib/links.ts";
const RELEASES = `${REPO}/releases/latest`;

const WIN_REQ = [
  "Windows 10 version 1809 or newer, or Windows 11, 64-bit",
  "A processor from 2013 or later (AVX2)",
  "Bluetooth for notifications, media, calls and remote control",
];
const IOS_REQ = ["iOS 17 or later (iPhone XR, XS, SE 2nd generation and newer)"];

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

export default function Download() {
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
            icon={<img alt="" width={24} height={24} className="h-6 w-6 rounded-[4px] bg-white p-[3px]" src={windowsLogo} />}
            name="Windows"
            requires={WIN_REQ}
          >
            <a className="btn-solid min-h-12 w-full px-6 text-base" href={RELEASES} target="_blank" rel="noopener noreferrer">
              Download the installer
            </a>
            <p className="small-print mt-2 text-center">From the latest release on GitHub</p>
          </Card>

          <Card
            icon={<img alt="" width={24} height={24} className="h-6 w-6 rounded-[5px]" src={logo} />}
            name="iPhone"
            requires={IOS_REQ}
          >
            <a className="btn-line min-h-12 w-full px-6 text-base" href={TESTFLIGHT} target="_blank" rel="noopener noreferrer">
              Get it on TestFlight
            </a>
            <p className="small-print mt-2 text-center">
              Open the link on the iPhone. The code is in{" "}
              <a className="u-link" href={IOS_REPO} target="_blank" rel="noopener noreferrer">
                tetherly-ios
              </a>
              .
            </p>
          </Card>
        </div>

        <p className="mt-10 max-w-3xl text-[0.9375rem] text-muted">
          Tetherly is free and open source under the AGPL-3.0. The Windows app is written in Rust
          with Tauri, and the iPhone app in Swift and SwiftUI. Both are on GitHub:{" "}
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
