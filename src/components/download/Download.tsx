import { AppVideos } from "@/components/app-videos/AppVideos";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { StoreButtons } from "@/components/StoreButtons";
import { BUPPI_SIZE, HeroTitle, IMG, STORY_CLASS } from "@/components/story/Story";
import type { Locale } from "@/i18n";
import { DOWNLOAD_PATH, getDownloadMessages } from "@/i18n/download";
import { FEATURES_URLS, getFeaturesMessages } from "@/i18n/features";
import { StoreRedirect } from "./StoreRedirect";

/** Landing scenes reused here, all 3:2 like the files in /landing. */
const SCENE_SIZE = { width: 1200, height: 800 };
const HERO_SCENE = "sentou";
const HERO_POLAROID = "banho";
const QR_SRC = "/download/qr.svg";
const QR_SIZE = 132;

/** The page that only asks for one thing: get the app from the store. */
export function DownloadLanding({ locale }: { locale: Locale }) {
  const m = getDownloadMessages(locale);

  return (
    <>
      <StoreRedirect />
      <Nav locale={locale} />
      <main>
        <div className={STORY_CLASS}>
          <header className="hero campaign cr-hero">
            <span className="cr-blob a" aria-hidden="true" />
            <span className="cr-blob b" aria-hidden="true" />
            <div className="wrap hero-grid">
              <div>
                <div className="eyebrow cr-pill">{m.hero.eyebrow}</div>
                <HeroTitle before={m.hero.titleBefore} highlight={m.hero.titleHighlight} after={m.hero.titleAfter} />
                <p className="lead" style={{ marginTop: 28 }}>
                  {m.hero.lead}
                </p>
                <StoreButtons size="lg" locale={locale} className="dl-stores" />
                <ul className="dl-facts">
                  {m.hero.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
                <div className="dl-qr">
                  <img src={QR_SRC} alt={m.qr.alt} width={QR_SIZE} height={QR_SIZE} />
                  <p>
                    <b>{m.qr.title}</b>
                    {m.qr.sub}
                  </p>
                </div>
              </div>

              <div className="cr-stage">
                <div className="cr-frame">
                  <img
                    src={`${IMG}/${HERO_SCENE}.webp`}
                    alt={m.hero.imageAlt}
                    {...SCENE_SIZE}
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                <figure className="cr-photo cr-stage-photo">
                  <img src={`${IMG}/${HERO_POLAROID}.webp`} alt={m.hero.polaroidAlt} {...SCENE_SIZE} loading="eager" />
                  <figcaption>{m.hero.polaroidCaption}</figcaption>
                </figure>
                <img className="dl-buppi" src={`${IMG}/buppi.webp`} alt="" {...BUPPI_SIZE} loading="lazy" />
              </div>
            </div>
          </header>

          <AppVideos locale={locale} tone="day" />

          <section className="chapter soft">
            <div className="wrap">
              <div className="more-head">
                <div className="eyebrow">{m.steps.eyebrow}</div>
                <h2 style={{ marginTop: 12 }}>{m.steps.title}</h2>
              </div>
              <div className="cr-path-wrap">
                <ol className="cr-grid3 cr-steps">
                  {m.steps.items.map((item, i) => (
                    <li key={item.title}>
                      <div className="cr-num">{i + 1}</div>
                      <h3>{item.title}</h3>
                      <p>{item.sub}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <StoreButtons size="lg" locale={locale} className="dl-stores dl-stores-end" />
              <p className="more-link">
                <a href={FEATURES_URLS[locale]}>{getFeaturesMessages(locale).linkLabel} →</a>
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer locale={locale} path={DOWNLOAD_PATH} />
    </>
  );
}
