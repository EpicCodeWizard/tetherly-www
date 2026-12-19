export const KNOWN = {
  EFFECTIVE_DATE: "December 19, 2026",
} as const;

export interface LegalPageDef {
  path: string;
  title: string;
  docTitle: string;
  meta: string;
  body: string;
}

export const LEGAL_PATHS = ["/privacy"] as const;
