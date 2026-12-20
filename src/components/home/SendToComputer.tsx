import { useEffect, useState } from "react";

import { isTouchDevice } from "@/lib/device.ts";

const URL_TO_SHARE = "https://github.com/EpicCodeWizard/tetherly";

// Phones and tablets: the download is for a Windows PC, so a visitor reading
// this on their iPhone gets a way to send the link to the PC (share sheet or
// copy). Nothing is sent anywhere by the site itself. Not prerendered.
export default function SendToComputer({ className = "" }: { className?: string }) {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setShow(isTouchDevice()), []);
  if (!show) return null;

  const send = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Tetherly",
          text: "Open this on my PC to download Tetherly",
          url: URL_TO_SHARE,
        });
        return;
      }
      await navigator.clipboard.writeText(URL_TO_SHARE);
      setCopied(true);
    } catch {
      // share sheet dismissed or clipboard blocked: nothing to do
    }
  };

  return (
    <div className={`max-w-xl border-y border-ink py-4 ${className}`}>
      <p className="leading-relaxed text-muted">
        <span className="font-semibold text-ink">Reading this on your iPhone?</span> The
        download goes on your Windows PC. The Windows app installs the iPhone app. TestFlight coming soon.
      </p>
      <button type="button" onClick={send} className="btn-line mt-3 w-full sm:w-auto">
        {copied ? "Link copied" : "Send this link to my PC"}
      </button>
    </div>
  );
}
