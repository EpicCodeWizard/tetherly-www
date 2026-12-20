import { KNOWN, type LegalPageDef } from "@/legal/known.ts";

const privacy = `Tetherly is an app for a Windows PC and an iPhone. This page says what it does
with your data, and what this website does.

## No account, no server
Tetherly has no account and no server of its own. The iPhone and the PC talk to each other
directly, over the cable, the local Wi-Fi network or Bluetooth. Your notifications, calls,
contacts, clipboard, files, photos, screen, camera and microphone go from the phone to the PC
and nowhere else.

## What stays on the PC
To work, the PC keeps the setup, the saved connections, contacts, call history and photos it
has downloaded, plus logs in \`%LOCALAPPDATA%\\Tetherly\\logs\`. **Pair a New iPhone** in the
app deletes all of it.

## Updates
The Windows app checks Github for a new release. Github sees that request like any other
download; see Github's own privacy statement.

## This website
This site sets no cookies and runs no analytics. The Windows download goes to Github and the iPhone link goes to
Apple's TestFlight.

## Questions
Open an issue on [Github](https://github.com/EpicCodeWizard/tetherly/issues).`;

export const LEGAL_PAGES: LegalPageDef[] = [
  {
    path: "/privacy",
    title: "Privacy",
    docTitle: "Privacy | Tetherly",
    meta: `Last updated ${KNOWN.EFFECTIVE_DATE}`,
    body: privacy,
  },
];
