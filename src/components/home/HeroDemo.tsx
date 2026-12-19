import { useEffect, useRef, useState } from "react";

import logo from "@/assets/logo/tetherly.svg";
import { IconBluetooth, IconCable, IconWifi, IconWindow } from "@/components/icons/app.tsx";
import { MessageFill, PhoneDown, PhoneFill, PauseFill, PersonFill } from "@/components/icons/phone.tsx";
import { FEATURES, HELD, limitedNow, usable, type Feature, type FeatureId, type Links } from "@/lib/features.ts";
import "@/components/home/hero-demo.css";

// The hero figure: Tetherly's main window on a PC (A) next to an iPhone (B).
// It runs on the same rules as the app: cards turn on and off, window cards
// open a window, and each card works only over the links its feature can use.
// Click a link chip to plug the cable in, or drop Bluetooth or Wi-Fi; the
// fastest link up is the one in use. The buttons under the iPhone make
// something happen on the phone, and the PC shows it when the card is on.
// Nothing here talks to a real phone.

type LinkKind = keyof Links;
type Toggles = Record<"notifications" | "media" | "clipboard" | "files" | "camera" | "microphone", boolean>;
type Win = "screen" | "phone" | "photos" | null;
type Call = { who: string; state: "incoming" | "outgoing" | "active" } | null;
type Banner = { id: number; app: string; title: string; body: string };
type Toast =
  | { id: number; kind: "note"; app: string; title: string; body: string }
  | { id: number; kind: "clip"; body: string };

const LINKS: { kind: LinkKind; label: string; icon: typeof IconCable }[] = [
  { kind: "wired", label: "Wired", icon: IconCable },
  { kind: "bluetooth", label: "Bluetooth", icon: IconBluetooth },
  { kind: "wifi", label: "Wi-Fi", icon: IconWifi },
];
// fastest first: the data link takes the cable, then Wi-Fi, and Bluetooth only as a last resort
const SPEED: LinkKind[] = ["wired", "wifi", "bluetooth"];

const MESSAGES = [
  { app: "Messages", title: "Maya", body: "Running 5 minutes late, save me a seat" },
  { app: "Calendar", title: "Dentist", body: "Tomorrow at 9:30" },
  { app: "Messages", title: "Dad", body: "Did the package come?" },
];
const CLIPS = ["Gate B14, boarding 9:40", "4417 Elm Street, Apt 2", "Meeting notes v3.docx"];
const PEOPLE = ["Maya", "Dad", "Office"];

const START_LINKS: Links = { wired: false, bluetooth: true, wifi: true };
const START_TOGGLES: Toggles = { notifications: true, media: false, clipboard: true, files: false, camera: false, microphone: false };

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const on = (e: MediaQueryListEvent) => setReduce(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce;
}

function Letter({ k }: { k: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink text-[0.8125rem] font-extrabold leading-none text-ink"
    >
      {k}
    </span>
  );
}

export default function HeroDemo() {
  const reduce = useReducedMotion();
  const [links, setLinks] = useState<Links>(START_LINKS);
  const [toggles, setToggles] = useState<Toggles>(START_TOGGLES);
  const [win, setWin] = useState<Win>(null);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [call, setCall] = useState<Call>(null);
  const [playing, setPlaying] = useState(true);
  const [copied, setCopied] = useState("");
  const [hint, setHint] = useState("");
  const [say, setSay] = useState("");
  const seq = useRef({ id: 1, msg: 0, clip: 0 });
  const touched = useRef(false);

  const inUse = SPEED.find((k) => links[k]) ?? null;
  const anyLink = inUse !== null;
  const featureOn = (f: Feature) => usable(f, links) && (f.window ? win === f.id : toggles[f.id as keyof Toggles]);
  const on = (id: FeatureId) => featureOn(FEATURES.find((f) => f.id === id)!);
  const callsOnPc = links.bluetooth;

  const nextId = () => seq.current.id++;
  const announce = (text: string) => setSay(text);

  // a toast stays about six seconds, the way Windows shows them
  const pushToast = (t: Toast) => {
    setToasts((list) => [...list.slice(-1), t]);
    window.setTimeout(() => setToasts((list) => list.filter((x) => x.id !== t.id)), 6000);
  };

  const message = (quiet = false) => {
    const m = MESSAGES[seq.current.msg++ % MESSAGES.length];
    const id = nextId();
    setBanners((b) => [{ id, ...m }, ...b].slice(0, 3));
    if (on("notifications")) {
      pushToast({ id, kind: "note", ...m });
      if (!quiet) announce(`${m.app} from ${m.title} on the iPhone, shown on the PC too.`);
      setHint("");
    } else {
      const why = !links.bluetooth
        ? "Notifications come over Bluetooth only, so the PC didn't get this one."
        : "Notifications is off on the PC, so only the iPhone shows it.";
      setHint(why);
      announce(why);
    }
  };

  // the entrance: one message arrives on the phone and on the PC, once
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (!touched.current) message(true);
    }, reduce ? 0 : 900);
    return () => window.clearTimeout(t);
    // only on load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const touch = () => {
    touched.current = true;
  };

  const ringIn = () => {
    touch();
    if (call) return;
    const who = PEOPLE[0];
    setCall({ who, state: "incoming" });
    if (callsOnPc) {
      setHint("");
      announce(`${who} is calling. Answer on the iPhone or on the PC.`);
    } else {
      const why = "Calls on the PC need Bluetooth, so it rings on the iPhone only.";
      setHint(why);
      announce(why);
    }
  };

  const dial = (who: string) => {
    touch();
    if (call) return;
    setCall({ who, state: "outgoing" });
    announce(`Calling ${who} from the PC. The iPhone places the call.`);
    window.setTimeout(() => setCall((c) => (c && c.state === "outgoing" ? { ...c, state: "active" } : c)), reduce ? 400 : 1600);
  };

  const answer = () => {
    setCall((c) => (c ? { ...c, state: "active" } : c));
    announce("Call answered. The call audio stays on the iPhone.");
  };
  const hangUp = () => {
    setCall(null);
    announce("Call ended.");
  };

  const copy = () => {
    touch();
    const text = CLIPS[seq.current.clip++ % CLIPS.length];
    setCopied(text);
    window.setTimeout(() => setCopied((c) => (c === text ? "" : c)), 2200);
    if (on("clipboard")) {
      pushToast({ id: nextId(), kind: "clip", body: text });
      setHint("");
      announce(`Copied on the iPhone. Ctrl+V on the PC pastes: ${text}`);
    } else {
      const why = anyLink ? "Clipboard is off on the PC, so the copy stayed on the iPhone." : "The iPhone isn't connected, so the copy stayed on it.";
      setHint(why);
      announce(why);
    }
  };

  const toggleLink = (k: LinkKind) => {
    touch();
    const next = { ...links, [k]: !links[k] };
    setLinks(next);
    const use = SPEED.find((x) => next[x]);
    const label = LINKS.find((l) => l.kind === k)!.label;
    announce(
      `${label} ${next[k] ? "connected" : "disconnected"}. ${use ? `${LINKS.find((l) => l.kind === use)!.label} is in use.` : "The iPhone is not connected."}`,
    );
    if (win && !usable(FEATURES.find((f) => f.id === win)!, next)) setWin(null);
    if (!next.bluetooth && call && call.state !== "active") setHint("");
  };

  const activate = (f: Feature) => {
    touch();
    if (!usable(f, links)) return;
    if (f.window) {
      const open = win === f.id;
      setWin(open ? null : (f.id as Win));
      announce(open ? `${f.title} window closed.` : `${f.title} window open.`);
      return;
    }
    const id = f.id as keyof Toggles;
    const next = !toggles[id];
    setToggles((t) => ({ ...t, [id]: next }));
    announce(`${f.title} ${next ? "on" : "off"}.`);
    if (id === "media" && next) setPlaying(true);
  };

  const available = FEATURES.filter((f) => usable(f, links));
  const held = FEATURES.filter((f) => !usable(f, links));
  const mediaOn = on("media");
  const cameraOn = on("camera");
  const micOn = on("microphone");

  return (
    <figure className="hd">
      <div className="hd-stage">
        {/* A: the PC */}
        <div className="hd-pc">
          <span className="hd-pin hd-pin-a">
            <Letter k="A" />
          </span>
          <div className="hd-monitor">
            <div className="hd-window" role="group" aria-label="Tetherly on the PC, a working copy of its main window">
              <div className="hd-titlebar">
                <img src={logo} alt="" width={18} height={18} className="hd-brand-mark" />
                <span className="hd-brand-name">Tetherly</span>
                <span className="hd-tb-buttons" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>

              <div className="hd-body">
                {!anyLink && (
                  <p className="hd-hint-line">The iPhone is not reachable. Plug it in, or keep it nearby with Bluetooth on.</p>
                )}
                {available.length > 0 && (
                  <section aria-label="Available">
                    <h3 className="hd-section">Available</h3>
                    <div className="hd-grid">
                      {available.map((f) => (
                        <Card key={f.id} f={f} links={links} on={featureOn(f)} onClick={() => activate(f)} />
                      ))}
                    </div>
                  </section>
                )}
                {held.length > 0 && (
                  <section aria-label="Unavailable">
                    <h3 className="hd-section hd-section-muted">Unavailable</h3>
                    <div className="hd-held">
                      {held.map((f) => {
                        const Icon = f.icon;
                        return (
                          <button key={f.id} type="button" className="hd-row" aria-disabled="true">
                            <Icon className="hd-row-icon" />
                            <span className="hd-card-text">
                              <span className="hd-row-title">{f.title}</span>
                              <span className="hd-row-state">{HELD[f.need]}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}
              </div>

              <div className="hd-status">
                <div className="hd-who">
                  {anyLink ? (
                    <>
                      <span className="hd-who-label">Connected to</span>
                      <span className="hd-who-name">iPhone</span>
                    </>
                  ) : (
                    <span className="hd-who-none">Not connected</span>
                  )}
                </div>
                <div className="hd-links" role="group" aria-label="Links to the iPhone. Press one to connect or disconnect it.">
                  {LINKS.map((l) => {
                    const state = !links[l.kind] ? "Not connected" : inUse === l.kind ? "In use" : "Connected";
                    const cls = !links[l.kind] ? "hd-link-off" : inUse === l.kind ? "hd-link-active" : "";
                    const Icon = l.icon;
                    return (
                      <button
                        key={l.kind}
                        type="button"
                        className={`hd-link ${cls}`}
                        aria-pressed={links[l.kind]}
                        aria-label={`${l.label}: ${state}`}
                        onClick={() => toggleLink(l.kind)}
                      >
                        <Icon className="hd-link-icon" width={18} height={18} strokeWidth={1.8} />
                        <span className="hd-link-text" aria-hidden="true">
                          <span className="hd-link-label">{l.label}</span>
                          <span className="hd-link-state">{state}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* the window a window card opens, over the main one */}
              {win && (
                <div className="hd-sub" role="group" aria-label={`${FEATURES.find((f) => f.id === win)!.title} window`}>
                  <div className="hd-sub-bar">
                    <span>{win === "screen" ? "Screen" : win === "phone" ? "Phone" : "Photos"}</span>
                    <button type="button" className="hd-sub-close" aria-label="Close the window" onClick={() => setWin(null)}>
                      <span aria-hidden="true">×</span>
                    </button>
                  </div>
                  {win === "screen" && (
                    <div className="hd-mirror" aria-label="The iPhone's screen, mirrored">
                      <div className="hd-mirror-phone" aria-hidden="true">
                        <PhoneScreen banners={banners} call={call} copied={copied} mediaOn={mediaOn} playing={playing} cameraOn={cameraOn} micOn={micOn} mini />
                      </div>
                      <p className="hd-mirror-note">{links.bluetooth ? "Keyboard and mouse control the iPhone" : "No remote control without Bluetooth"}</p>
                    </div>
                  )}
                  {win === "phone" && (
                    <div className="hd-phonewin">
                      <p className="hd-phonewin-tabs" aria-hidden="true">
                        <span className="is-on">Favorites</span>
                        <span>Recents</span>
                        <span>Contacts</span>
                        <span>Keypad</span>
                      </p>
                      <ul>
                        {PEOPLE.map((p) => (
                          <li key={p}>
                            <span className="hd-avatar" aria-hidden="true">
                              <PersonFill size={16} />
                            </span>
                            <span className="hd-phonewin-name">{p}</span>
                            <button
                              type="button"
                              className="hd-dial"
                              disabled={!callsOnPc || !!call}
                              aria-label={callsOnPc ? `Call ${p}` : `Call ${p}. Calls need Bluetooth.`}
                              onClick={() => dial(p)}
                            >
                              <PhoneFill size={14} />
                            </button>
                          </li>
                        ))}
                      </ul>
                      {!callsOnPc && <p className="hd-phonewin-note">Contacts only. Calls need Bluetooth.</p>}
                    </div>
                  )}
                  {win === "photos" && (
                    <div className="hd-photos" aria-label="The iPhone's photo library">
                      {Array.from({ length: 12 }, (_, i) => (
                        <span key={i} className={`hd-photo hd-photo-${i % 6}`} aria-hidden="true" />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Windows toasts and the call, bottom right like the real ones */}
              <div className="hd-toasts">
                {call && callsOnPc && (
                  <div className="hd-toast hd-toast-call" role="group" aria-label={`Call with ${call.who}`}>
                    <p className="hd-toast-app">
                      <img src={logo} alt="" width={12} height={12} /> Tetherly
                    </p>
                    <p className="hd-toast-title">
                      {call.state === "incoming" ? `${call.who} is calling` : call.state === "outgoing" ? `Calling ${call.who}` : `On a call with ${call.who}`}
                    </p>
                    <p className="hd-toast-body">{call.state === "active" ? "The call audio stays on the iPhone." : "From the iPhone"}</p>
                    <div className="hd-toast-actions">
                      {call.state === "incoming" ? (
                        <>
                          <button type="button" className="hd-btn hd-btn-red" onClick={hangUp}>
                            Decline
                          </button>
                          <button type="button" className="hd-btn hd-btn-green" onClick={answer}>
                            Accept
                          </button>
                        </>
                      ) : (
                        <button type="button" className="hd-btn hd-btn-red" onClick={hangUp}>
                          End
                        </button>
                      )}
                    </div>
                  </div>
                )}
                {toasts.map((t) => (
                  <div key={t.id} className="hd-toast" aria-hidden="true">
                    <p className="hd-toast-app">
                      <img src={logo} alt="" width={12} height={12} /> {t.kind === "note" ? `${t.app} from iPhone` : "Clipboard"}
                    </p>
                    {t.kind === "note" ? (
                      <>
                        <p className="hd-toast-title">{t.title}</p>
                        <p className="hd-toast-body">{t.body}</p>
                      </>
                    ) : (
                      <>
                        <p className="hd-toast-title">Copied on the iPhone</p>
                        <p className="hd-toast-body">Ctrl+V pastes "{t.body}"</p>
                      </>
                    )}
                  </div>
                ))}
                {mediaOn && (
                  <div className="hd-toast hd-media" role="group" aria-label="Now playing on the iPhone">
                    <span className="hd-media-art" aria-hidden="true" />
                    <span className="hd-media-text">
                      <span className="hd-toast-title">Morning playlist</span>
                      <span className="hd-toast-body">{playing ? "Playing on the iPhone" : "Paused"}</span>
                    </span>
                    <button
                      type="button"
                      className="hd-media-btn"
                      aria-label={playing ? "Pause the iPhone" : "Play on the iPhone"}
                      onClick={() => setPlaying((p) => !p)}
                    >
                      {playing ? <PauseFill size={16} /> : <PlayGlyph />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="hd-stand" aria-hidden="true" />
        </div>

        {/* B: the iPhone */}
        <div className="hd-phone-col">
          <span className="hd-pin hd-pin-b">
            <Letter k="B" />
          </span>
          <div className="hd-phone" role="group" aria-label="The iPhone">
            <PhoneScreen
              banners={banners}
              call={call}
              copied={copied}
              mediaOn={mediaOn}
              playing={playing}
              cameraOn={cameraOn}
              micOn={micOn}
              onAnswer={answer}
              onHangUp={hangUp}
              onPlay={() => setPlaying((p) => !p)}
            />
          </div>
          <div className="hd-actions" role="group" aria-label="Make something happen on the iPhone">
            <button type="button" className="btn-line hd-action" onClick={() => { touch(); message(); }}>
              <MessageFill size={18} aria-hidden="true" /> A message arrives
            </button>
            <button type="button" className="btn-line hd-action" onClick={ringIn} disabled={!!call}>
              <PhoneFill size={18} aria-hidden="true" /> A call comes in
            </button>
            <button type="button" className="btn-line hd-action" onClick={copy}>
              <CopyGlyph /> Copy something
            </button>
          </div>
        </div>
      </div>

      <figcaption className="hd-caption">
        <p>Press a card to turn it on or off. Press Wired, Bluetooth or Wi-Fi to connect or drop that link.</p>
        <p className={`hd-hint ${hint ? "" : "invisible"}`}>{hint || " "}</p>
        <p className="sr-only" aria-live="polite">
          {say}
        </p>
      </figcaption>

      <ol className="hd-key" aria-label="Key to the drawing">
        <li>
          <Letter k="A" />
          <span>
            <span className="sr-only">A: </span>The PC. Tetherly runs here, on Windows 10 or 11.
          </span>
        </li>
        <li>
          <Letter k="B" />
          <span>
            <span className="sr-only">B: </span>The iPhone, with the Tetherly app open on it.
          </span>
        </li>
      </ol>
    </figure>
  );
}

function Card({ f, links, on, onClick }: { f: Feature; links: Links; on: boolean; onClick: () => void }) {
  const Icon = f.icon;
  const limited = limitedNow(f, links);
  const lit = on && !f.window;
  const state = f.window ? (on ? "Window open" : limited || "Opens a window") : on ? "On" : "Off";
  return (
    <div className={`hd-card ${lit ? "hd-card-on" : ""}`}>
      <button
        type="button"
        className="hd-card-main"
        onClick={onClick}
        aria-pressed={f.window ? undefined : on}
        aria-label={f.window ? `${f.title}: ${on ? "window open, press to close" : `opens a window${limited ? `. ${limited}` : ""}`}` : `${f.title}: ${on ? "on" : "off"}`}
      >
        <Icon className="hd-card-icon" aria-hidden="true" />
        <span className="hd-card-text" aria-hidden="true">
          <span className="hd-card-title">{f.title}</span>
          <span className="hd-card-state">{state}</span>
        </span>
      </button>
      {f.window && (
        <span className="hd-card-badge" aria-hidden="true">
          <IconWindow width={14} height={14} />
        </span>
      )}
    </div>
  );
}

function PhoneScreen({
  banners,
  call,
  copied,
  mediaOn,
  playing,
  cameraOn,
  micOn,
  mini = false,
  onAnswer,
  onHangUp,
  onPlay,
}: {
  banners: Banner[];
  call: Call;
  copied: string;
  mediaOn: boolean;
  playing: boolean;
  cameraOn: boolean;
  micOn: boolean;
  mini?: boolean;
  onAnswer?: () => void;
  onHangUp?: () => void;
  onPlay?: () => void;
}) {
  // the mirrored copy is a picture: nothing in it takes focus
  const tab = mini ? -1 : undefined;
  return (
    <div className={`hd-ps ${mini ? "hd-ps-mini" : ""} ${call ? "hd-ps-incall" : ""}`}>
      <div className="hd-ps-status">
        <span>9:41</span>
        <span className="hd-ps-island" />
        <span className="hd-ps-dots">
          {cameraOn && <span className="hd-dot hd-dot-green" title="Camera in use" />}
          {micOn && <span className="hd-dot hd-dot-orange" title="Microphone in use" />}
        </span>
      </div>

      {call ? (
        <div className="hd-ps-call">
          <span className="hd-ps-avatar">
            <PersonFill size={mini ? 22 : 40} />
          </span>
          <p className="hd-ps-call-name">{call.who}</p>
          <p className="hd-ps-call-state">{call.state === "incoming" ? "incoming call" : call.state === "outgoing" ? "calling…" : "On the iPhone"}</p>
          <div className="hd-ps-call-btns">
            {call.state === "incoming" && (
              <button type="button" tabIndex={tab} className="hd-round hd-round-red" aria-label="Decline on the iPhone" onClick={onHangUp}>
                <PhoneDown size={mini ? 12 : 22} />
              </button>
            )}
            {call.state === "incoming" ? (
              <button type="button" tabIndex={tab} className="hd-round hd-round-green" aria-label="Accept on the iPhone" onClick={onAnswer}>
                <PhoneFill size={mini ? 12 : 22} />
              </button>
            ) : (
              <button type="button" tabIndex={tab} className="hd-round hd-round-red" aria-label="End on the iPhone" onClick={onHangUp}>
                <PhoneDown size={mini ? 12 : 22} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <p className="hd-ps-clock" aria-hidden="true">
            9:41
          </p>
          <div className="hd-ps-stack">
            {mediaOn && (
              <div className="hd-ps-card hd-ps-media">
                <span className="hd-media-art" aria-hidden="true" />
                <span className="hd-ps-media-text">
                  <span className="hd-ps-title">Morning playlist</span>
                  <span className="hd-ps-body">{playing ? "Playing" : "Paused"}</span>
                </span>
                <button type="button" tabIndex={tab} className="hd-ps-play" aria-label={playing ? "Pause" : "Play"} onClick={onPlay}>
                  {playing ? <PauseFill size={mini ? 9 : 16} /> : <PlayGlyph small={mini} />}
                </button>
              </div>
            )}
            <ul className="hd-ps-banners" aria-label={mini ? undefined : "Notifications on the iPhone"}>
              {banners.map((b) => (
                <li key={b.id} className="hd-ps-card hd-ps-banner">
                  <span className="hd-ps-app">{b.app}</span>
                  <span className="hd-ps-title">{b.title}</span>
                  <span className="hd-ps-body">{b.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
      {copied && !call && <p className="hd-ps-copied">Copied</p>}
      <span className="hd-ps-home" aria-hidden="true" />
    </div>
  );
}

function PlayGlyph({ small = false }: { small?: boolean }) {
  const s = small ? 9 : 16;
  return (
    <svg width={s} height={s} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
    </svg>
  );
}

function CopyGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="8.5" y="8.5" width="11" height="12" rx="2.5" />
      <path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H7A2.5 2.5 0 0 0 4.5 6v8A2.5 2.5 0 0 0 7 16.5h1.5" />
    </svg>
  );
}
