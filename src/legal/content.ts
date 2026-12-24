import { KNOWN, type LegalPageDef } from "@/legal/known.ts";

const privacy = `Tetherly is an app for a Windows PC and an iPhone. This page says what it does
with your data, and what this website does.

## No account, no server
Tetherly has no account and no server of its own. The iPhone and the PC talk to each other
directly, over the cable, the local Wi-Fi network or Bluetooth. Your notifications, calls,
contacts, clipboard, files, photos, screen, audio, camera and microphone go from the phone to the PC
and nowhere else.

## What stays on the PC
To work, the PC keeps the setup, the saved connections, contacts, call history and photos it
has downloaded, plus logs in \`%LOCALAPPDATA%\\Tetherly\\logs\`. **Pair a New iPhone** in the
app deletes all of it.

## Your Apple ID
The Windows app installs the iPhone app over the cable and signs it with your Apple ID.
**Tetherly never saves your password or verification codes.** It keeps your Apple ID email and
Apple's sign-in session on the PC, encrypted with Windows (DPAPI) so only your Windows account
can read them, and uses them only to install and re-sign the iPhone app, so you don't sign in
every time. **Sign out** in the app deletes them, and when Apple ends the session the app
deletes it and asks for the password again. None of it goes into logs. It goes only to Apple
(\`gsa.apple.com\` and \`developerservices2.apple.com\`).

To accept a sign-in, Apple needs "anisette" data that identifies the computer. Tetherly gets it
from a public anisette server (\`mac-ani.jkcoxson.com\`, \`ani.sidestore.io\` or
\`ani.iloader.app\`). That server never sees your Apple ID or password.

Besides the sign-in, the PC keeps three things for the install, none with your Apple ID or
password: the signing key, encrypted for your Windows account, so the app can be signed again
every 7 days; the anisette identity of the PC, so each sign-in doesn't count as a new device;
and a list of installs with the phone's name and ID, the Apple team ID and when the app expires.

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
