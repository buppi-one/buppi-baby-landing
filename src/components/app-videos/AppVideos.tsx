import type { Locale } from "@/i18n";
import { APP_VIDEO_IDS, getAppVideosMessages } from "@/i18n/appVideos";
import { VideoReel } from "./VideoReel";

const VIDEO_DIR = "/videos";
/** Size of the encoded files in /public/videos. */
const VIDEO_SIZE = { width: 540, height: 1170 };

/** Real screen recordings of the app, playing in turn inside one phone outline. */
export function AppVideos({ locale, tone = "day" }: { locale: Locale; tone?: "day" | "soft" }) {
  const m = getAppVideosMessages(locale);
  const clips = APP_VIDEO_IDS.map((id) => ({
    id,
    src: `${VIDEO_DIR}/${id}-${locale}.mp4`,
    poster: `${VIDEO_DIR}/${id}-${locale}.jpg`,
    title: m.clips[id].title,
    sub: m.clips[id].sub,
    label: m.videoLabel.replace("{title}", m.clips[id].title),
  }));

  return (
    <section className={`chapter ${tone} av-section`}>
      <div className="wrap">
        <div className="more-head">
          <div className="eyebrow">{m.eyebrow}</div>
          <h2 style={{ marginTop: 12 }}>{m.title}</h2>
          <p className="lead" style={{ marginTop: 14 }}>
            {m.lead}
          </p>
        </div>
        <VideoReel clips={clips} {...VIDEO_SIZE} />
      </div>
    </section>
  );
}
