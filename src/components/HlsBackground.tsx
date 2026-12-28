import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { HLS_SRC } from "../lib/site";

type Props = {
  flip?: boolean;
};

export function HlsBackground({ flip = false }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    let cancelled = false;

    video.muted = true;
    video.playsInline = true;

    const fail = () => {
      if (!cancelled) setFailed(true);
    };

    const tryPlay = () => {
      void video.play().catch(() => {
        // Autoplay can be blocked. The gradient underlay remains visible.
      });
    };

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_SRC;
      video.addEventListener("loadeddata", tryPlay);
      video.addEventListener("error", fail);
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true });
      hls.loadSource(HLS_SRC);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, tryPlay);
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal) return;
        fail();
        hls?.destroy();
        hls = null;
      });
    } else {
      fail();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || failed) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(video);

    const giveUp = window.setTimeout(() => {
      if (video.readyState < 2) fail();
    }, 9000);

    return () => {
      cancelled = true;
      window.clearTimeout(giveUp);
      observer.disconnect();
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("error", fail);
      hls?.destroy();
    };
  }, [failed]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a2633_0%,_#0a0a0a_58%,_#050505_100%)]" />
      {failed ? null : (
        <video
          ref={videoRef}
          className="absolute left-1/2 top-1/2 min-h-full min-w-full object-cover opacity-90"
          style={{
            transform: flip ? "translate(-50%, -50%) scaleY(-1)" : "translate(-50%, -50%)",
            filter: "saturate(0.78) brightness(0.78)",
          }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
    </div>
  );
}
