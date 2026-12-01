"use client";

import { useEffect, useRef, useState } from "react";

export type ReelClip = {
  id: string;
  src: string;
  poster: string;
  title: string;
  sub: string;
  /** Read by screen readers while this clip is on the phone. */
  label: string;
};

/** Share of the phone that must be on screen before the reel plays. */
const VISIBLE_RATIO = 0.5;

/**
 * One phone that plays the clips one after the other, silently and in a loop,
 * only while it is on screen. The list beside it names each clip, shows which
 * one is playing and lets the reader jump to another.
 */
export function VideoReel({ clips, width, height }: { clips: ReelClip[]; width: number; height: number }) {
  const [active, setActive] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const visibleRef = useRef(false);
  const reducedRef = useRef(false);
  const clip = clips[active];

  // Plays while on screen; with reduced motion the reader starts it by hand.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedRef.current) {
      video.controls = true;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          // Autoplay can be refused (data saver, low power); the poster stays.
          video.play().catch(() => {
            video.controls = true;
          });
        } else {
          video.pause();
        }
      },
      { threshold: VISIBLE_RATIO },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // A new clip was chosen: the element already has the new source, start it.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (barRef.current) barRef.current.style.transform = "scaleX(0)";
    if (visibleRef.current && !reducedRef.current) video.play().catch(() => {});
  }, [active]);

  function showProgress() {
    const video = videoRef.current;
    if (!video || !barRef.current || !video.duration) return;
    barRef.current.style.transform = `scaleX(${video.currentTime / video.duration})`;
  }

  function choose(index: number) {
    if (index === active) {
      const video = videoRef.current;
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
      return;
    }
    visibleRef.current = true;
    setActive(index);
  }

  return (
    <div className="av-reel">
      <div className="av-phone">
        <video
          ref={videoRef}
          key={clip.id}
          src={clip.src}
          poster={clip.poster}
          aria-label={clip.label}
          width={width}
          height={height}
          muted
          playsInline
          preload="none"
          onTimeUpdate={showProgress}
          onEnded={() => setActive((active + 1) % clips.length)}
        />
      </div>
      <ol className="av-list">
        {clips.map((item, i) => (
          <li key={item.id} className={i === active ? "on" : ""}>
            <span className="av-step" aria-hidden="true">
              {i + 1}
            </span>
            <div className="av-text">
              <h3>
                {/* The button stretches over the whole row (see .av-list button::after). */}
                <button type="button" aria-current={i === active} onClick={() => choose(i)}>
                  {item.title}
                </button>
              </h3>
              <p>{item.sub}</p>
              <span className="av-bar" aria-hidden="true">
                <span ref={i === active ? barRef : undefined} />
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
