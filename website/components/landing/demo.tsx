'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { basePath } from '@/lib/shared';

// Only one recording plays at a time: while the tour is on screen, the hero video waits.
const TOUR_EVENT = 'eql:tour';
const TURN_MS = 9000;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Phone({ children, android }: { children: ReactNode; android?: boolean }) {
  return (
    <div className={`h-full bg-[#26302a] p-[9px] ${android ? 'rounded-[30px]' : 'rounded-[46px]'}`}>
      <div className={`h-full overflow-hidden ${android ? 'rounded-[22px]' : 'rounded-[38px]'}`}>{children}</div>
    </div>
  );
}

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || reducedMotion()) return;
    let inView = false;
    let tourActive = false;
    const sync = () => (inView && !tourActive ? video.play().catch(() => {}) : video.pause());
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    }, { threshold: 0.2 });
    io.observe(video);
    const onTour = (e: Event) => {
      tourActive = (e as CustomEvent<boolean>).detail;
      sync();
    };
    window.addEventListener(TOUR_EVENT, onTour);
    return () => {
      io.disconnect();
      window.removeEventListener(TOUR_EVENT, onTour);
    };
  }, []);

  return (
    <div className="relative mx-auto w-[min(300px,72vw)] p-[22px]">
      <span className="corner c-tl absolute left-0 top-0 size-[22px] border-l-2 border-t-2 border-green" />
      <span className="corner c-tr absolute right-0 top-0 size-[22px] border-r-2 border-t-2 border-green" />
      <span className="corner c-bl absolute bottom-0 left-0 size-[22px] border-b-2 border-l-2 border-green" />
      <span className="corner c-br absolute bottom-0 right-0 size-[22px] border-b-2 border-r-2 border-green" />
      <div className="aspect-[378/800]">
        <Phone>
          <video
            ref={ref}
            src={`${basePath}/demo/demo-ios.mp4`}
            poster={`${basePath}/demo/poster-ios.jpg`}
            width={360}
            height={782}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="The example app opening a PDF, an image and text files with QuickLook on iOS"
            className="h-full w-full bg-[#f2f2f7] object-cover"
          />
        </Phone>
      </div>
    </div>
  );
}

type Step = [ReactNode, string?];
type Platform = { name: string; title: string; body: ReactNode; steps: Step[]; link: [string, string]; video: string; size: [number, number] };

const c = (s: string) => <code className="font-mono text-[0.88em]">{s}</code>;

const PLATFORMS: Platform[] = [
  {
    name: 'iOS',
    title: 'QuickLook, inside your app.',
    body: <>A modal {c('QLPreviewController')} over the current screen, a swipe gallery for several files, markup, and a promise that waits for the user to close it.</>,
    steps: [
      ['Downloads the URL with your headers', '30 s timeout'],
      ['Presents QuickLook over the current screen'],
      ['The user marks up the file and taps Done', 'onSavedEditedCopy'],
      ['The dismiss animation starts', 'onWillDismiss'],
      ['The preview closes, the download is deleted', 'onDismiss'],
    ],
    link: ['/docs/guides/events', 'Events and the dismiss lifecycle'],
    video: 'ios',
    size: [360, 782],
  },
  {
    name: 'Android',
    title: 'The apps your users already have.',
    body: <>An {c('ACTION_VIEW')} chooser lists the installed apps that open the file type. The FileProvider ships with the library, so there is nothing to add to your manifest.</>,
    steps: [
      ['Downloads the URL with your headers', '30 s timeout'],
      ['Finds the MIME type from the extension, or from the bytes'],
      [<>Shares the file as a {c('content://')} URI</>],
      [<>Opens the chooser, titled with {c('chooserTitle')}</>],
      ['The promise resolves once the chooser is up'],
    ],
    link: ['/docs/platform-differences', 'Platform differences'],
    video: 'android',
    size: [360, 800],
  },
  {
    name: 'Web',
    title: 'A new tab, and nothing else.',
    body: <>The browser has its own viewers, so the module opens the URL in a new tab. Call it from a tap, or the pop-up blocker may stop it.</>,
    steps: [
      [c("window.open(uri, '_blank', 'noopener,noreferrer')")],
      [<>Works with {c('http(s):')} and {c('blob:')} URIs</>],
      ['Headers are ignored and no events fire'],
    ],
    link: ['/docs/guides/web', 'Web support'],
    video: 'web',
    size: [1280, 720],
  },
];

export function PlatformTour() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const state = useRef({ inView: false, held: false, elapsed: 0 });

  // Play the active recording only while the stage is on screen.
  useEffect(() => {
    const s = state.current;
    s.elapsed = 0;
    videos.current.forEach((v, n) => {
      if (!v) return;
      if (n !== active) return v.pause();
      v.currentTime = 0;
      if (s.inView) v.play().catch(() => {});
    });
  }, [active]);

  useEffect(() => {
    const s = state.current;
    const el = stage.current!;
    const io = new IntersectionObserver(([e]) => {
      s.inView = e.isIntersecting;
      window.dispatchEvent(new CustomEvent(TOUR_EVENT, { detail: s.inView }));
      const v = videos.current.find((x) => x && !x.closest('[hidden]'));
      if (s.inView) v?.play().catch(() => {});
      else v?.pause();
    }, { threshold: 0.5 });
    io.observe(el);
    if (reducedMotion()) return () => io.disconnect();

    // Hand over to the next platform every TURN_MS, unless the pointer holds it.
    let raf = 0;
    let last = 0;
    const frame = (t: number) => {
      if (s.inView && !s.held) {
        s.elapsed += t - (last || t);
        if (s.elapsed >= TURN_MS) setActive((n) => (n + 1) % PLATFORMS.length);
        root.current?.style.setProperty('--t', String(Math.min(s.elapsed / TURN_MS, 1)));
      }
      last = t;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const hold = (held: boolean) => {
    state.current.held = held;
    if (held) root.current?.setAttribute('data-held', '');
    else root.current?.removeAttribute('data-held');
  };

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? PLATFORMS.length - 1 : 0;
    if (!d) return;
    const next = (active + d) % PLATFORMS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={root} className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 rounded-[18px] bg-panel p-5 shadow-[inset_0_0_0_1px_var(--hi-line)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:p-10">
      <div className="min-w-0">
        <div role="tablist" aria-label="Platform" onKeyDown={onKey} className="inline-flex rounded-xl bg-bg p-1 shadow-[inset_0_0_0_1px_var(--hi-line)]">
          {PLATFORMS.map((p, n) => (
            <button
              key={p.name}
              ref={(b) => { tabs.current[n] = b; }}
              role="tab"
              id={`tab-${p.video}`}
              aria-selected={n === active}
              aria-controls={`pane-${p.video}`}
              tabIndex={n === active ? 0 : -1}
              onClick={() => setActive(n)}
              className={`relative min-h-10 min-w-[92px] overflow-hidden rounded-[9px] px-4 font-mono text-[14px] font-medium transition-colors ${n === active ? 'bg-inv text-inv-fg' : 'text-fg2 hover:text-fg'}`}
            >
              {p.name}
              {n === active && <span className="seg-fill absolute inset-x-2.5 bottom-[5px] h-0.5 rounded-sm bg-green" aria-hidden="true" />}
            </button>
          ))}
        </div>
        {PLATFORMS.map((p, n) => (
          <div key={p.name} id={`pane-${p.video}`} role="tabpanel" aria-labelledby={`tab-${p.video}`} hidden={n !== active} className="swap">
            <h2 className="disp mb-3.5 mt-6 text-[38px] leading-[0.98] sm:text-[52px]">{p.title}</h2>
            <p className="m-0 mb-6 text-[17px] leading-[1.6] text-fg2">{p.body}</p>
            <ol className="m-0 mb-6 list-none p-0">
              {p.steps.map(([text, note], k) => (
                <li key={k} className="grid grid-cols-[34px_minmax(0,1fr)_auto] items-baseline gap-2 border-b border-line py-[11px] text-[16px]">
                  <span className="font-mono text-[13px] text-fg3">{String(k + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 [overflow-wrap:anywhere]">{text}</span>
                  <span className="whitespace-nowrap font-mono text-[13px] text-acc">{note}</span>
                </li>
              ))}
            </ol>
            <Link href={p.link[0]} className="group font-mono text-[14px] text-acc">
              {p.link[1]} <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        ))}
      </div>
      <div
        ref={stage}
        onPointerEnter={(e) => e.pointerType === 'mouse' && hold(true)}
        onPointerLeave={() => hold(false)}
        className="relative h-[clamp(440px,52vw,640px)] overflow-hidden rounded-[14px] bg-night-2 dark:bg-night"
      >
        {PLATFORMS.map((p, n) => (
          <div key={p.name} hidden={n !== active} className="swap absolute inset-6 flex items-center justify-center">
            {p.video === 'web' ? (
              <div className="w-full rounded-[14px] bg-[#26302a] px-1.5 pb-1.5">
                <div className="flex h-[34px] items-center gap-[7px] px-2.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-[#3a463e]" />
                  <span className="size-2.5 rounded-full bg-[#3a463e]" />
                  <span className="size-2.5 rounded-full bg-[#3a463e]" />
                </div>
                <Video p={p} setRef={(v) => { videos.current[n] = v; }} className="aspect-video w-full rounded-lg bg-white" />
              </div>
            ) : (
              <div className={`h-full ${p.video === 'ios' ? 'aspect-[378/800]' : 'aspect-[378/818]'}`}>
                <Phone android={p.video === 'android'}>
                  <Video p={p} setRef={(v) => { videos.current[n] = v; }} className="h-full w-full bg-[#f2f2f7] object-cover" />
                </Phone>
              </div>
            )}
          </div>
        ))}
        <span className="held-hint absolute bottom-3 right-3.5 font-mono text-[12px] text-snow-3">paused while you watch</span>
      </div>
    </div>
  );
}

function Video({ p, setRef, className }: { p: Platform; setRef: (v: HTMLVideoElement | null) => void; className: string }) {
  return (
    <video
      ref={setRef}
      src={`${basePath}/demo/demo-${p.video}.mp4`}
      poster={`${basePath}/demo/poster-${p.video}.jpg`}
      width={p.size[0]}
      height={p.size[1]}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`The example app on ${p.name}`}
      className={`block ${className}`}
    />
  );
}
