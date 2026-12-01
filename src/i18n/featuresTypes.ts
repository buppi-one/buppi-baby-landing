/** Who gets the feature: everyone, Pro only, or everyone with more in Pro. */
export type FeaturePlan = "free" | "pro" | "both";

export type FeatureItem = { title: string; body: string; plan: FeaturePlan };

export type FeatureGroup = {
  /** Anchor of the section, the same in every language. */
  id: string;
  /** Short name used in the index at the top and in the machine-readable list. */
  name: string;
  title: string;
  lead: string;
  items: FeatureItem[];
};

export type FeaturesMessages = {
  metaTitle: string;
  metaDescription: string;
  footerLink: string;
  /** Text of the links other pages use to point here. */
  linkLabel: string;
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    lead: string;
    indexLabel: string;
    updated: string;
  };
  planLabels: Record<FeaturePlan, string>;
  groups: FeatureGroup[];
  plans: {
    eyebrow: string;
    title: string;
    lead: string;
    freeTitle: string;
    freeNote: string;
    freeItems: string[];
    proTitle: string;
    proNote: string;
    /** First line of the Pro list: everything in free comes with it. */
    proIncludes: string;
    proMore: string;
    proItems: string[];
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  closing: { title: string; lead: string };
};
