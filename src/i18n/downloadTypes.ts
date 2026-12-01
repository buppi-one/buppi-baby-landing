export type DownloadStep = { title: string; sub: string };

export type DownloadMessages = {
  metaTitle: string;
  metaDescription: string;
  footerLink: string;
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    lead: string;
    facts: string[];
    imageAlt: string;
    polaroidAlt: string;
    polaroidCaption: string;
  };
  qr: { title: string; sub: string; alt: string };
  steps: { eyebrow: string; title: string; items: DownloadStep[] };
};
