"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function FlightScene() {
  const shot = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = source.current;
    const container = shot.current;
    if (!video || !container) return;

    // Keep the original homepage entrance on the video wrapper.
    const motion = gsap.matchMedia();
    let entrance: gsap.core.Timeline | undefined;
    motion.add("(min-width: 741px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(container, { x: "-45vw", scale: 0.96, filter: "brightness(1)", opacity: 0 });
      entrance = gsap.timeline({ delay: 0.2 })
        .to(container, { opacity: 1, duration: 2, ease: "power2.out" }, 0)
        .to(container, { x: "0vw", scale: 1, filter: "brightness(1.08)", duration: 4, ease: "power3.inOut" }, 0)
        .to(container, { y: 8, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1 });
      return () => { entrance = undefined; };
    });

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const lowData = connection?.saveData || ["2g", "slow-2g"].includes(connection?.effectiveType ?? "");
    let visible = true;
    const sync = () => {
      const play = visible && !document.hidden && !reduced.matches && !lowData;
      if (play) {
        entrance?.resume();
        video.play().catch(() => {});
      } else {
        // Keep the poster visible if playback was disabled on arrival.
        if (entrance && entrance.time() < 4) entrance.seek(4);
        entrance?.pause();
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      motion.revert();
      video.pause();
    };
  }, []);

  return (
    <div className="flight-sky" aria-hidden="true">
      <div ref={shot} className="flight-shot">
        <video
          ref={source}
          src="/gallery/video1.mp4"
          poster="/gallery/video1.webp"
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="metadata"
          className="h-full w-full object-cover"
          style={{ transform: "translate3d(0,0,0)" }}
        />
        <div className="absolute inset-0 bg-azure/10 mix-blend-overlay" />
      </div>
    </div>
  );
}
