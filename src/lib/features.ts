import type { ComponentType, SVGProps } from "react";

import {
  IconBell,
  IconCamera,
  IconClipboard,
  IconFolder,
  IconKeyboard,
  IconMic,
  IconMusic,
  IconPhone,
  IconPhotos,
  IconScreen,
  IconSpeaker,
} from "@/components/icons/app.tsx";

// What each feature needs, from the app's feature gate (src-tauri/src/featuregate.rs):
// Bluetooth only, the cable or Wi-Fi ("fast"), or any link at all.
export type Need = "bluetooth" | "fast" | "any";
export type Links = { wired: boolean; bluetooth: boolean; wifi: boolean };
export type FeatureId =
  | "screen"
  | "notifications"
  | "media"
  | "phone"
  | "clipboard"
  | "files"
  | "photos"
  | "camera"
  | "microphone"
  | "speaker";

export type Feature = {
  id: FeatureId;
  /** the card title in the app (en.json main.cards) */
  title: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  need: Need;
  /** opens a window in the app instead of turning on and off */
  window?: boolean;
  /** what the card says while Bluetooth is missing but the card still works */
  limited?: string;
};

export const FEATURES: Feature[] = [
  { id: "screen", title: "Screen", icon: IconScreen, need: "fast", window: true, limited: "No remote control" },
  { id: "notifications", title: "Notifications", icon: IconBell, need: "bluetooth" },
  { id: "media", title: "Media", icon: IconMusic, need: "bluetooth" },
  { id: "phone", title: "Phone", icon: IconPhone, need: "any", window: true, limited: "Contacts only" },
  { id: "clipboard", title: "Clipboard", icon: IconClipboard, need: "any" },
  { id: "files", title: "Files", icon: IconFolder, need: "fast" },
  { id: "photos", title: "Photos", icon: IconPhotos, need: "fast", window: true },
  { id: "camera", title: "Camera", icon: IconCamera, need: "fast" },
  { id: "microphone", title: "Microphone", icon: IconMic, need: "fast" },
  { id: "speaker", title: "Bluetooth Speaker", icon: IconSpeaker, need: "any" },
];

// the app's own reasons (en.json main.held)
export const HELD: Record<Need, string> = {
  bluetooth: "Requires the iPhone on Bluetooth",
  fast: "Requires the cable or Wi-Fi",
  any: "Requires a connection to the iPhone",
};

export function usable(f: Feature, l: Links): boolean {
  if (f.need === "bluetooth") return l.bluetooth;
  if (f.need === "fast") return l.wired || l.wifi;
  return l.wired || l.wifi || l.bluetooth;
}

/** Cut down: the card works, but a part of it needs Bluetooth too. */
export function limitedNow(f: Feature, l: Links): string {
  return f.limited && usable(f, l) && !l.bluetooth ? f.limited : "";
}

const REMOTE_ICON = IconKeyboard;

// What each feature does and which links carry it, for the feature picker and
// the links table. From the app's README, en.json and its feature gate.
export type Over = [boolean, string?];
export type Detail = {
  key: string;
  title: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  text: string;
  wired: Over;
  wifi: Over;
  bluetooth: Over;
};

export const DETAILS: Detail[] = [
  {
    key: "notifications",
    title: "Notifications",
    icon: IconBell,
    text: "The iPhone's notifications show up as Windows notifications, with the phone's own actions on them, so you can read and act on them without picking up the phone.",
    wired: [false],
    wifi: [false],
    bluetooth: [true],
  },
  {
    key: "phone",
    title: "Calls and contacts",
    icon: IconPhone,
    text: "Dial, answer, hold and merge calls from the PC, with your favorites, recents and contacts in a Phone window. The call itself, and its audio, stays on the iPhone.",
    wired: [true, "Contacts only"],
    wifi: [true, "Contacts only"],
    bluetooth: [true],
  },
  {
    key: "media",
    title: "Media",
    icon: IconMusic,
    text: "See what the iPhone is playing in Windows, and play, pause and skip it with the PC's media keys.",
    wired: [false],
    wifi: [false],
    bluetooth: [true],
  },
  {
    key: "speaker",
    title: "Bluetooth Speaker",
    icon: IconSpeaker,
    text: "Turn on the Bluetooth Speaker card and the PC plays the iPhone's audio. With the iPhone on Bluetooth, the phone sends its audio to the PC on its own, with no AirPlay menu. Without Bluetooth, the PC shows up as an AirPlay speaker over Wi-Fi, or plays the audio over the cable. It stops during calls and starts again after, so call audio stays on the iPhone.",
    wired: [true, "Audio only"],
    wifi: [true, "AirPlay"],
    bluetooth: [true, "First choice"],
  },
  {
    key: "clipboard",
    title: "Clipboard",
    icon: IconClipboard,
    text: "Copy on one device and paste on the other. Text, images and files sync both ways. On the iPhone, two shortcuts do it: Send Clipboard and Get Clipboard. The iPhone app installs them, and you can add both to Control Center.",
    wired: [true],
    wifi: [true],
    bluetooth: [true],
  },
  {
    key: "files",
    title: "Files",
    icon: IconFolder,
    text: "The iPhone's files show up in File Explorer as drive P:, so you can browse them like any other drive on the PC.",
    wired: [true],
    wifi: [true],
    bluetooth: [false],
  },
  {
    key: "photos",
    title: "Photos",
    icon: IconPhotos,
    text: "Browse the iPhone's photo library in a Photos window on the PC. Download photos and videos to the PC, or add new ones to the phone.",
    wired: [true],
    wifi: [true],
    bluetooth: [false],
  },
  {
    key: "screen",
    title: "Screen mirroring",
    icon: IconScreen,
    text: "The iPhone's screen and sound, mirrored in a phone-shaped window on the PC, over the cable or Wi-Fi. The PC also shows up in the iPhone's Screen Mirroring list, like an AirPlay receiver.",
    wired: [true],
    wifi: [true, "AirPlay"],
    bluetooth: [false],
  },
  {
    key: "remote",
    title: "Remote control",
    icon: REMOTE_ICON,
    text: "With the screen mirrored, the PC's keyboard and mouse control the iPhone. The phone sees them as a Bluetooth keyboard and mouse.",
    wired: [true, "Plus Bluetooth"],
    wifi: [true, "Plus Bluetooth"],
    bluetooth: [false, "Not alone"],
  },
  {
    key: "camera",
    title: "Camera",
    icon: IconCamera,
    text: "The iPhone's camera becomes a Windows webcam, much like Continuity Camera on a Mac. Video call apps list it with the PC's other cameras.",
    wired: [true],
    wifi: [true],
    bluetooth: [false],
  },
  {
    key: "microphone",
    title: "Microphone",
    icon: IconMic,
    text: "The iPhone's microphone becomes a Windows microphone, for calls, recording or anything else that listens.",
    wired: [true],
    wifi: [true],
    bluetooth: [false],
  },
];
