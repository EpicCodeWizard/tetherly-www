import { Link } from "react-router-dom";

import logo from "@/assets/logo/tetherly.svg";
import { IOS_REPO, REPO } from "@/lib/links.ts";

const LEGAL_LINKS: { label: string; to: string }[] = [
  { label: "Privacy", to: "/privacy" },
];

const LINK = "inline-flex min-h-11 items-center text-muted transition-colors duration-150 hover:text-ink";

export default function Footer() {
  return (
    <footer>
      <div className="container grid gap-8 py-10 text-sm lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <Link to="/" className="wide inline-flex min-h-11 items-center gap-2 text-xl font-extrabold">
            <span className="brand-chip">
              <span className="logo-tile"><img src={logo} width={26} height={26} className="h-[26px] w-[26px]" alt="" /></span>
              Tetherly
            </span>
          </Link>
          <p className="mt-2 max-w-sm text-[0.9375rem] text-muted">
            A Microsoft Phone Link alternative for iPhone, built with Rust and Tauri. Free and open source under the AGPL-3.0.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col whitespace-nowrap sm:flex-row sm:flex-wrap sm:gap-x-5 lg:col-span-7 lg:justify-end">
          {LEGAL_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className={LINK}>
              {link.label}
            </Link>
          ))}
          <a href={REPO} target="_blank" rel="noopener noreferrer" className={LINK}>
            Windows app on Github
          </a>
          <a href={IOS_REPO} target="_blank" rel="noopener noreferrer" className={LINK}>
            iPhone app on Github
          </a>
        </nav>
        <div className="flex items-center justify-between gap-4 border-t border-line pt-6 lg:col-span-12">
          <p className="text-muted">© 2026 Sarvesh Madullapalli. Tetherly is not affiliated with Apple or Microsoft.</p>
        </div>
      </div>
    </footer>
  );
}
