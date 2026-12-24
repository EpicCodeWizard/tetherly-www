import { Minus, Plus } from "lucide-react";

import { REPO } from "@/lib/links.ts";

// Keep in sync with the FAQPage JSON-LD in index.html.
const QA = [
  {
    q: "Does it work without Bluetooth?",
    a: "Yes, over the cable or Wi-Fi: the clipboard, files, photos, screen mirroring, the camera, the microphone, the Bluetooth Speaker card and your contacts. Notifications, media controls, calls and remote control need Bluetooth, because that's the only way iOS offers them.",
  },
  {
    q: "Does the call audio come through the PC?",
    a: "No. You answer, place, hold and end calls from the PC, but you talk through the iPhone. Call audio stays on the phone.",
  },
  {
    q: "Can the PC play my iPhone's audio?",
    a: "Yes, with the Bluetooth Speaker card. It's off until you turn it on. When the iPhone is on Bluetooth, the PC uses Bluetooth audio, because the phone sends to it on its own and there's no AirPlay menu to pick from. Otherwise the PC shows up as an AirPlay speaker over Wi-Fi, or plays the audio over the cable. It stops for calls, and while the speaker uses AirPlay or the cable, screen mirroring waits.",
  },
  {
    q: "How does the clipboard work on the iPhone?",
    a: "Two shortcuts, Send Clipboard and Get Clipboard. The iPhone app installs them from Apple's Shortcuts links. To run them from Control Center, add a Shortcut control there and pick one of them.",
  },
  {
    q: "How does the iPhone app get on my phone?",
    a: "The Windows app installs it. Plug the iPhone into the PC, sign in with your Apple ID in the Windows app, and it puts Tetherly on the phone. TestFlight coming soon.",
  },
  {
    q: "Which Windows and iPhone do I need?",
    a: "Windows 10 version 1809 or newer, or Windows 11, on a 64-bit PC. The iPhone needs iOS 17 or later. On Windows 10 the webcam shows up only in apps that use DirectShow; on Windows 11 every app sees it.",
  },
  {
    q: "Can I keep Microsoft Phone Link on?",
    a: "Better not. Phone Link takes the iPhone's audio and blocks calls and contacts, so Tetherly asks you to turn it off and links to the setting.",
  },
  {
    q: "Do I need the Apple Devices app?",
    a: "For the cable, yes. Tetherly reaches the iPhone over USB through Apple's device service, which comes with the Apple Devices app (or iTunes). Wi-Fi and Bluetooth don't need it.",
  },
  {
    q: "What does it cost, and where does my data go?",
    a: "Nothing. Tetherly is free and open source under the AGPL-3.0. There's no account and no Tetherly server: the iPhone and the PC talk to each other directly. The Windows app checks Github for updates.",
  },
];

export default function FaqSimple() {
  return (
    <section id="faq" className="py-16 lg:py-24">
      <div className="container grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="display-lg">Before you ask</h2>
          <p className="lede mt-3">
            Something missing?{" "}
            <a href={`${REPO}/issues`} className="u-link" target="_blank" rel="noopener noreferrer">
              Open an issue on Github
            </a>
            .
          </p>
        </div>

        <div className="border-b border-line lg:col-span-8">
          {QA.map((item) => (
            <details key={item.q} className="group border-t border-line">
              <summary className="wide flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-bold leading-snug [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus size={20} strokeWidth={2} aria-hidden="true" className="shrink-0 text-link group-open:hidden" />
                <Minus size={20} strokeWidth={2} aria-hidden="true" className="hidden shrink-0 text-link group-open:block" />
              </summary>
              <p className="pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
