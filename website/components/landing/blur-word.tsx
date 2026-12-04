// A word out of focus. Two stacked copies, sharp and blurred, crossfade: animating the blur
// radius repaints every frame and stutters, opacity stays on the compositor.
// load and reveal: sharp, then out of focus (hover brings it back). focus: blurred, then sharp.
export function BlurWord({ children, when }: { children: string; when: 'load' | 'reveal' | 'focus' }) {
  return (
    <span className={`blur-word blur-${when}`} data-text={children}>
      <span className="blur-sharp">{children}</span>
    </span>
  );
}
