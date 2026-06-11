import { useEffect, useRef, useState, type ReactNode } from 'react';

const VIMEO_API_SRC = 'https://player.vimeo.com/api/player.js';

declare global {
  interface Window {
    Vimeo?: { Player: new (el: HTMLIFrameElement) => VimeoPlayer };
  }
}

type VimeoPlayer = {
  play: () => Promise<void>;
  pause: () => Promise<void>;
  on: (event: string, cb: () => void) => void;
  ready: () => Promise<void>;
  unload?: () => Promise<void>;
};

function loadVimeoApi(): Promise<NonNullable<Window['Vimeo']>> {
  return new Promise((resolve) => {
    if (window.Vimeo?.Player) return resolve(window.Vimeo);
    let s = document.querySelector(
      `script[src="${VIMEO_API_SRC}"]`,
    ) as HTMLScriptElement | null;
    const onLoad = () => {
      if (window.Vimeo?.Player) resolve(window.Vimeo);
    };
    if (!s) {
      s = document.createElement('script');
      s.src = VIMEO_API_SRC;
      s.async = true;
      s.addEventListener('load', onLoad);
      document.head.appendChild(s);
    } else {
      s.addEventListener('load', onLoad);
      onLoad();
    }
  });
}

function LockedVimeo({
  videoId,
  title,
  caption,
}: {
  videoId: string;
  title: string;
  caption: ReactNode;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<VimeoPlayer | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadVimeoApi().then((Vimeo) => {
      if (cancelled || !iframeRef.current) return;
      const player = new Vimeo.Player(iframeRef.current);
      playerRef.current = player;
      player.on('play', () => setPlaying(true));
      player.on('pause', () => setPlaying(false));
      player.on('ended', () => setPlaying(false));
      player.ready().then(() => setReady(true));
    });
    return () => {
      cancelled = true;
      playerRef.current?.unload?.().catch(() => {});
    };
  }, []);

  const toggle = () => {
    const p = playerRef.current;
    if (!p) return;
    if (playing) p.pause(); else p.play();
  };

  const src =
    `https://player.vimeo.com/video/${videoId}` +
    `?badge=0&autopause=0&controls=0&title=0&byline=0&portrait=0` +
    `&dnt=1&pip=0&keyboard=0&playsinline=1`;

  return (
    <div className="video-testimonial">
      <h3 className="video-testimonial-caption">{caption}</h3>
      <div className="video-testimonial-inner">
        <iframe
          ref={iframeRef}
          src={src}
          allow="autoplay; picture-in-picture; clipboard-write; encrypted-media; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          title={title}
        />
        <button
          type="button"
          className={`video-testimonial-toggle ${playing ? 'is-playing' : 'is-paused'}`}
          onClick={toggle}
          onContextMenu={(e) => e.preventDefault()}
          aria-label={playing ? 'Pause video' : 'Play video'}
          disabled={!ready}
        >
          <span className={`pp-icon ${playing ? 'pp-pause' : 'pp-play'}`} aria-hidden />
        </button>
      </div>
    </div>
  );
}

export default function VideoTestimonials() {
  return (
    <section className="video-testimonials-section">
      <div className="step-header-wrap">
        <div className="step-inner">
          <h2 className="step-headline">What My Students Have To Say</h2>
          <div className="step-divider" />
        </div>
      </div>
      <div className="video-testimonials-grid">
        <LockedVimeo
          videoId="1200188192"
          title="How Jaxon 4xd his commissions"
          caption={
            <>
              How Jaxon <span className="accent">4xd</span> His Commissions
            </>
          }
        />
        <LockedVimeo
          videoId="1200188191"
          title="How Jayden 4xd his commissions"
          caption={
            <>
              How Jayden <span className="accent">4xd</span> His Commissions
            </>
          }
        />
      </div>
    </section>
  );
}
