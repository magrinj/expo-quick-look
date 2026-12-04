export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <main className="flex flex-1 flex-col bg-bg bg-[radial-gradient(ellipse_70%_45%_at_85%_0%,var(--hi-glow),transparent_70%)] bg-size-[100%_900px] bg-no-repeat text-fg">
      {children}
    </main>
  );
}
