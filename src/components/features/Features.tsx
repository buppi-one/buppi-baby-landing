import { AppVideos } from "@/components/app-videos/AppVideos";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { StoreButtons } from "@/components/StoreButtons";
import { HeroTitle, STORY_CLASS } from "@/components/story/Story";
import { localePath, type Locale } from "@/i18n";
import { DOWNLOAD_PATH, getDownloadMessages } from "@/i18n/download";
import { FEATURES_URLS, getFeaturesMessages } from "@/i18n/features";
import { STORE_LINKS } from "@/lib/links";

const SITE_URL = "https://buppi.baby";
const PLANS_ANCHOR = "gratis-e-pro";
const FAQ_ANCHOR = "perguntas";

/** Line drawings for the free and Pro lists, on a 24px grid. */
const PLAN_ICONS = {
  check: <polyline points="5 12.5 10 17.5 19 7" />,
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.5v4l2.5 2M9.5 3h5" />
    </>
  ),
  chart: <path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />,
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  flag: <path d="M5 21V4M5 4.500h11l-2 4 2 4H5" />,
  shield: <path d="M12 3l7.5 3v5.500c0 4.5-3.2 7.8-7.5 9.5-4.3-1.7-7.5-5-7.5-9.500V6z" />,
  heart: <path d="M12 20.500s-7-4.3-8.7-9C2 7.5 5 4.5 8.3 5.8 10.3 6.6 12 8.5 12 8.500s1.7-1.9 3.7-2.700C19 4.5 22 7.5 20.7 11.500c-1.7 4.7-8.7 9-8.7 9z" />,
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M2.5 20c.5-3.5 3-5.5 6.5-5.500s6 2 6.5 5.500M16 5.300a3.5 3.5 0 0 1 0 6.400M18.5 14.800c1.7.8 2.7 2.5 3 5.2" />
    </>
  ),
  sync: <path d="M4 12a8 8 0 0 1 13.7-5.600L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-13.7 5.600L4 15.500M4 20v-4.500h4.5" />,
  chat: <path d="M4 5.500h16v11H11l-4.5 3.500v-3.500H4z" />,
  image: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="M20.5 15.500l-4.5-4.5-7 7" />
    </>
  ),
  doc: <path d="M6.5 3h8l4 4v14h-12zM14 3v4.500h4.500M9.5 12.500h5M9.5 16.500h5" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  bell: <path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.5 2h-15zM10 20.500a2.2 2.2 0 0 0 4 0" />,
  book: <path d="M12 6.500C10 5 7 4.5 4 5v13.500c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500V20" />,
  contrast: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.500a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.500h2" />
    </>
  ),
} as const;

type PlanIconName = keyof typeof PLAN_ICONS;

/** One icon per line of the free and Pro lists, in the order the texts come. */
const FREE_ICONS: PlanIconName[] = ["timer", "chart", "moon", "clock", "flag", "shield", "heart", "users", "sync", "chat", "image", "doc"];
const PRO_ICONS: PlanIconName[] = ["calendar", "bell", "image", "book", "clock", "doc", "heart", "chat", "contrast", "phone"];
const FALLBACK_ICON: PlanIconName = "check";

function PlanIcon({ name }: { name: PlanIconName }) {
  return (
    <span className="ft-ic" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {PLAN_ICONS[name]}
      </svg>
    </span>
  );
}

/**
 * The same content for machines: the app with its feature list, and the
 * direct questions as a FAQ, so search engines and assistants can quote them.
 */
function FeaturesJsonLd({ locale }: { locale: Locale }) {
  const m = getFeaturesMessages(locale);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["SoftwareApplication", "MobileApplication"],
        name: "Buppi Baby",
        url: `${SITE_URL}${FEATURES_URLS[locale]}`,
        description: m.hero.lead,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "iOS, Android",
        inLanguage: ["pt-BR", "en", "es", "fr"],
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
        downloadUrl: [STORE_LINKS.appStore, STORE_LINKS.playStore],
        featureList: m.groups.flatMap((group) => group.items.map((item) => `${item.title}: ${item.body}`)),
      },
      {
        "@type": "FAQPage",
        mainEntity: m.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Every feature of the app, written out in full for people, search engines and assistants. */
export function FeaturesLanding({ locale }: { locale: Locale }) {
  const m = getFeaturesMessages(locale);

  return (
    <>
      <FeaturesJsonLd locale={locale} />
      <Nav locale={locale} />
      <main>
        <div className={STORY_CLASS}>
          <header className="hero campaign cr-hero ft-hero">
            <span className="cr-blob a" aria-hidden="true" />
            <span className="cr-blob b" aria-hidden="true" />
            <div className="wrap">
              <div className="eyebrow cr-pill">{m.hero.eyebrow}</div>
              <HeroTitle before={m.hero.titleBefore} highlight={m.hero.titleHighlight} after={m.hero.titleAfter} />
              <p className="lead" style={{ marginTop: 28 }}>
                {m.hero.lead}
              </p>
              <nav className="ft-index" aria-label={m.hero.indexLabel}>
                <span>{m.hero.indexLabel}</span>
                <ul>
                  {m.groups.map((group) => (
                    <li key={group.id}>
                      <a href={`#${group.id}`}>{group.name}</a>
                    </li>
                  ))}
                  <li>
                    <a href={`#${PLANS_ANCHOR}`}>{m.plans.eyebrow}</a>
                  </li>
                  <li>
                    <a href={`#${FAQ_ANCHOR}`}>{m.faq.eyebrow}</a>
                  </li>
                </ul>
              </nav>
              <p className="ft-updated">{m.hero.updated}</p>
            </div>
          </header>

          <AppVideos locale={locale} tone="day" />

          {m.groups.map((group, i) => (
            <section className={`chapter ${i % 2 === 0 ? "soft" : "day"} ft-group`} id={group.id} key={group.id}>
              <div className="wrap">
                <div className="ft-head">
                  <h2>{group.title}</h2>
                  <p className="lead">{group.lead}</p>
                </div>
                <div className="ft-grid">
                  {group.items.map((item) => (
                    <article key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                      {/* After the text in the markup, so a plain-text reading keeps title, description, plan. */}
                      <p className={`ft-plan ${item.plan}`}>{m.planLabels[item.plan]}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          ))}

          <section className="chapter night ft-plans" id={PLANS_ANCHOR}>
            <div className="wrap">
              <div className="ft-head">
                <div className="eyebrow">{m.plans.eyebrow}</div>
                <h2 style={{ marginTop: 12 }}>{m.plans.title}</h2>
                <p className="lead">{m.plans.lead}</p>
              </div>
              <div className="ft-cols">
                <div className="ft-col">
                  <div className="ft-col-head">
                    <h3>{m.plans.freeTitle}</h3>
                    <p>{m.plans.freeNote}</p>
                  </div>
                  <ul>
                    {m.plans.freeItems.map((item, i) => (
                      <li key={item}>
                        <PlanIcon name={FREE_ICONS[i] ?? FALLBACK_ICON} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="ft-col pro">
                  <div className="ft-col-head">
                    <h3>{m.plans.proTitle}</h3>
                    <p>{m.plans.proNote}</p>
                  </div>
                  <p className="ft-all">
                    <PlanIcon name="check" />
                    {m.plans.proIncludes}
                  </p>
                  <p className="ft-more">{m.plans.proMore}</p>
                  <ul>
                    {m.plans.proItems.map((item, i) => (
                      <li key={item}>
                        <PlanIcon name={PRO_ICONS[i] ?? FALLBACK_ICON} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="chapter day" id={FAQ_ANCHOR}>
            <div className="wrap">
              <div className="more-head">
                <div className="eyebrow">{m.faq.eyebrow}</div>
                <h2 style={{ marginTop: 12 }}>{m.faq.title}</h2>
              </div>
              <div className="ft-faq">
                {m.faq.items.map((item) => (
                  <div key={item.q}>
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="chapter soft ft-end">
            <div className="wrap">
              <h2>{m.closing.title}</h2>
              <p className="lead">{m.closing.lead}</p>
              <StoreButtons size="lg" locale={locale} className="dl-stores dl-stores-end" />
              <p className="more-link">
                <a href={localePath(locale, DOWNLOAD_PATH)}>{getDownloadMessages(locale).footerLink} →</a>
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer locale={locale} alternates={FEATURES_URLS} />
    </>
  );
}
