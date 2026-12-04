import type { CSSProperties } from 'react';
import Link from 'next/link';
import { LogoMark } from '@/components/logo';
import { Install } from '@/components/landing/install';
import { BlurWord } from '@/components/landing/blur-word';
import { HeroVideo, PlatformTour } from '@/components/landing/demo';
import { Reveal } from '@/components/landing/reveal';
import { Stars } from '@/components/landing/stars';
import { ThemeToggle } from '@/components/landing/theme-toggle';
import { basePath, githubUrl } from '@/lib/shared';

const NAMING = [
  ['1st', 'Content-Disposition', 'the filename the server sends'],
  ['2nd', 'URL path', 'its last segment, if it has an extension'],
  ['3rd', 'Content-Type', 'an extension from the MIME type'],
];

const API = [
  ['previewFile', 'one file, local or remote', 'api/preview-file'],
  ['previewFiles', 'a swipe gallery on iOS, tabs on web', 'api/preview-files'],
  ['canPreview', 'check before you open', 'api/can-preview'],
  ['generateThumbnail', 'a PNG of the file, on iOS', 'api/generate-thumbnail'],
  ['addListener', 'dismiss and edit events, on iOS', 'api/events'],
  ['/mock', 'a Jest mock, ready to import', 'guides/testing'],
];

const kicker = 'rv font-mono text-[14px] text-fg3';
const h2 = 'rv disp m-0 text-[40px] leading-[0.98] sm:text-[52px] lg:text-[64px]';
const lead = 'rv m-0 text-[18px] leading-[1.6] text-fg2';

/** Stagger index for the entrance and reveal delays in global.css. */
const i = (n: number) => ({ '--i': n }) as CSSProperties;

function Brackets({ size, width }: { size: number; width: number }) {
  const k = 'corner absolute border-acc';
  const s = { width: size, height: size };
  return (
    <>
      <span className={`${k} c-tl left-0 top-0`} style={{ ...s, borderLeftWidth: width, borderTopWidth: width }} />
      <span className={`${k} c-tr right-0 top-0`} style={{ ...s, borderRightWidth: width, borderTopWidth: width }} />
      <span className={`${k} c-bl bottom-0 left-0`} style={{ ...s, borderLeftWidth: width, borderBottomWidth: width }} />
      <span className={`${k} c-br bottom-0 right-0`} style={{ ...s, borderRightWidth: width, borderBottomWidth: width }} />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <header className="enter wrap flex items-center justify-between gap-4 py-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <LogoMark size={36} />
          <span className="whitespace-nowrap text-[17px] font-medium sm:text-[19px]">expo-quick-look</span>
        </Link>
        <nav className="flex items-center gap-3 text-[16px] sm:gap-6">
          <Link href="/docs" className="hidden text-fg2 transition-colors hover:text-fg sm:inline">Docs</Link>
          <Link href="/docs/api/preview-file" className="hidden text-fg2 transition-colors hover:text-fg md:inline">API</Link>
          <a href={`${githubUrl}/blob/main/CHANGELOG.md`} className="hidden text-fg2 transition-colors hover:text-fg lg:inline">Changelog</a>
          <ThemeToggle />
          <a href={githubUrl} className="press flex min-h-11 items-center gap-2 whitespace-nowrap rounded-[10px] bg-inv px-4 font-medium text-inv-fg">
            GitHub <Stars />
          </a>
        </nav>
      </header>

      <section className="wrap grid items-center gap-12 pb-24 pt-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:pt-12">
        <div className="flex min-w-0 flex-col gap-7">
          <span className="enter flex items-center gap-2.5 font-mono text-[14px] text-fg2" style={i(1)}>
            <span className="size-2 shrink-0 rounded-full bg-green" />
            native file preview for Expo · iOS, Android and web
          </span>
          <h1 className="disp m-0 text-[52px] leading-[0.96] sm:text-[76px] lg:text-[66px] xl:text-[86px]">
            <span className="enter glyph-room inline-block" style={i(2)}>
              Not a <BlurWord when="load">WebView,</BlurWord>
            </span>
            <br />
            <span className="enter relative inline-block px-[0.17em] py-1 text-acc sm:whitespace-nowrap" style={i(3)}>
              <Brackets size={14} width={3} />
              the system viewer.
            </span>
          </h1>
          <p className={`enter ${lead.replace('rv ', '')} max-w-[560px] text-[19px]`} style={i(4)}>
            One call opens a local file or a URL in QuickLook on iOS, in the user’s own apps on Android, in a new tab on the web. Downloads, auth headers, editing and dismiss events included.
          </p>
          <div className="enter flex flex-wrap items-center gap-3" style={i(5)}>
            <Install />
            <Link href="/docs/installation" className="press group flex min-h-[52px] items-center gap-1.5 rounded-[10px] bg-inv px-[22px] text-[17px] font-medium text-inv-fg">
              Read the quick start
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </Link>
          </div>
          <span className="enter font-mono text-[13px] text-fg3" style={i(6)}>Expo development builds · iOS 15.1+ · TypeScript · MIT</span>
        </div>
        <div className="enter flex flex-col items-center gap-1.5" style={i(4)}>
          <HeroVideo />
          <span className="font-mono text-[13px] text-fg3">the example app, on iOS</span>
        </div>
      </section>

      <Reveal as="section" className="wrap pb-[120px]">
        <div className="rv">
          <PlatformTour />
        </div>
      </Reveal>

      <Reveal as="section" className="wrap grid items-start gap-12 pb-[120px] lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <span className={kicker}>remote files</span>
          <h2 className={h2} style={i(1)}>
            Pass a URL. Get the right <BlurWord when="reveal">file.</BlurWord>
          </h2>
          <p className={lead} style={i(2)}>
            An API endpoint with no extension still opens as a PDF: the module names the download so the viewer knows its type. Headers go with the request on iOS and Android.
          </p>
          <Link href="/docs/guides/remote-files" className="rv group font-mono text-[14px] text-acc" style={i(3)}>
            Remote files and authenticated downloads <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <pre className="rv m-0 overflow-x-auto rounded-[14px] bg-night-2 p-6 font-mono text-[14px] leading-[1.75] text-snow-3" style={i(1)}>
            <span className="text-snow">await</span> ExpoQuickLook.<span className="text-green">previewFile</span>({'{\n'}
            {'  '}uri: <span className="text-snow">&apos;https://api.example.com/documents/123/download&apos;</span>,{'\n'}
            {'  '}requestOptions: {'{\n'}
            {'    '}headers: {'{'} Authorization: <span className="text-snow">`Bearer {'${token}'}`</span> {'}'},{'\n'}
            {'  }'},{'\n'}
            {'}'});
          </pre>
          <ol className="m-0 flex list-none flex-col gap-2 p-0">
            {NAMING.map(([order, title, note], n) => (
              <li key={title} className="rv grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-x-3 rounded-xl bg-panel px-5 py-4 shadow-[inset_0_0_0_1px_var(--hi-line)] sm:grid-cols-[44px_190px_minmax(0,1fr)]" style={i(n + 2)}>
                <span className="font-mono text-[13px] font-medium text-acc">{order}</span>
                <span className="font-medium">{title}</span>
                <span className="col-start-2 text-[15px] text-fg3 sm:col-start-3">{note}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal as="section" className="wrap pb-[120px]">
        <div className="grid overflow-hidden rounded-[14px] bg-panel shadow-[inset_0_0_0_1px_var(--hi-line)] sm:grid-cols-2 lg:grid-cols-3">
          {API.map(([name, note, slug], n) => (
            <Link key={name} href={`/docs/${slug}`} className="rv card flex flex-col gap-1.5 px-[26px] py-6 shadow-[inset_-1px_-1px_0_var(--hi-line)] transition-colors hover:bg-[var(--hi-line)]" style={i(n)}>
              <span className="flex items-center justify-between gap-2 font-mono text-[15px]">
                {name}
                <span className="arrow text-acc" aria-hidden="true">→</span>
              </span>
              <span className="text-[14.5px] text-fg3">{note}</span>
            </Link>
          ))}
        </div>
      </Reveal>

      <section className="bg-night text-snow">
        <Reveal className="wrap grid items-end gap-10 py-24 lg:grid-cols-2">
          <h2 className="rv disp m-0 text-[44px] leading-[0.96] sm:text-[64px] lg:text-[80px]">
            Tap a file. See it <span className="whitespace-nowrap text-green"><BlurWord when="focus">clearly.</BlurWord></span>
          </h2>
          <div className="flex flex-col gap-3">
            <Link href="/docs/installation" className="rv press flex min-h-[52px] items-center justify-center rounded-[10px] bg-green text-[17px] font-medium text-night" style={i(2)}>
              Read the quick start
            </Link>
            <a href={`${basePath}/llms.txt`} className="rv press flex min-h-[52px] items-center justify-center rounded-[10px] text-[17px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] transition-colors hover:bg-white/5" style={i(3)}>
              Give your agent the docs (llms.txt)
            </a>
          </div>
        </Reveal>
        <Reveal as="footer" className="wrap">
          <div className="rule h-px bg-white/12" />
          <div className="flex flex-wrap justify-between gap-4 py-7 text-[14px] text-snow-3">
            <span className="rv" style={i(1)}>
              MIT. Made by <a href="https://www.linkedin.com/in/jeremy-magrin/" className="text-snow hover:underline">Jérémy Magrin</a>, part of{' '}
              <a href="https://useffect.sh" className="text-snow hover:underline">useffect.sh</a>.
            </span>
            <span className="flex gap-[22px] font-mono">
              {[['github', githubUrl], ['npm', 'https://www.npmjs.com/package/@magrinj/expo-quick-look'], ['llms.txt', `${basePath}/llms.txt`]].map(([label, href], n) => (
                <a key={label} href={href} className="rv text-snow-2 transition-colors hover:text-snow" style={i(n + 2)}>{label}</a>
              ))}
            </span>
          </div>
        </Reveal>
      </section>
    </>
  );
}
