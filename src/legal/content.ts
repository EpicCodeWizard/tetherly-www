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

## Your Apple ID
The Windows app installs the iPhone app over the cable and signs it with your Apple ID.
**Tetherly never saves your Apple ID, password, verification codes or Apple session.** They
stay in the app's memory while it runs, are left out of logs, and are gone when it closes, so
you sign in again after a restart. They go only to Apple (\`gsa.apple.com\` and
\`developerservices2.apple.com\`).

To accept a sign-in, Apple needs "anisette" data that identifies the computer. Tetherly gets it
from a public anisette server (\`mac-ani.jkcoxson.com\`, \`ani.sidestore.io\` or
\`ani.iloader.app\`). That server never sees your Apple ID or password.

The PC keeps three things for the install, none with your Apple ID or password: the signing key,
encrypted for your Windows account, so the app can be signed again every 7 days; the anisette
identity of the PC, so each sign-in doesn't count as a new device; and a list of installs with
the phone's name and ID, the Apple team ID and when the app expires.

## Updates
The Windows app checks Github for a new release. Github sees that request like any other
download; see Github's own privacy statement.

## This website
This site sets no cookies and runs no analytics. The Windows download goes to Github.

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
