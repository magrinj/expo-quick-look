// A document in a viewfinder: the magrin.fr corner brackets around a page.
export function LogoMark({ size = 34 }: { size?: number }) {
  const k = 'absolute size-[26%] border-green';
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }} aria-hidden="true">
      <span className={`${k} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${k} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${k} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${k} bottom-0 right-0 border-b-2 border-r-2`} />
      <svg width={size * 0.36} height={size * 0.45} viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M2 1h8l4 4v14H2z" />
        <path d="M10 1v4h4" />
      </svg>
    </span>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={28} />
      <span className="text-[16px] font-medium">expo-quick-look</span>
    </span>
  );
}
