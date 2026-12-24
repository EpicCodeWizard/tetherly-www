// canonical and og:url always name the real domain, also in local previews
export const SITE = "https://tetherly.tools";
const origin = () => SITE;

export const HOME_TITLE = "Tetherly: your iPhone on your Windows PC";
export const HOME_DESCRIPTION =
  "Use your iPhone's notifications, calls, clipboard, files, photos, screen, audio, camera and microphone on a Windows 10 or 11 PC. Tetherly is a free, open source alternative to Microsoft Phone Link.";

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  robots?: string;
}

function metaByName(name: string): HTMLMetaElement {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  return el;
}

function metaByProperty(property: string): HTMLMetaElement {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  return el;
}

function canonicalLink(): HTMLLinkElement {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  return el;
}

export function applyMeta({ title, description, path, robots }: PageMeta) {
  // path is router-relative; the base is where the site is served from
  const url = `${origin()}${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
  document.title = title;
  metaByName("description").content = description;
  metaByName("robots").content =
    robots ??
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  canonicalLink().href = url;
  metaByProperty("og:title").content = title;
  metaByProperty("og:description").content = description;
  metaByProperty("og:url").content = url;
  metaByName("twitter:title").content = title;
  metaByName("twitter:description").content = description;
}

export function applyHomeMeta() {
  applyMeta({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
  });
}
