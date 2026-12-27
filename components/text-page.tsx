/** Heading and column for the plain text pages. */
export function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="min-h-[70vh] bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:py-24">
        <h1 className="mb-8 font-display text-5xl font-black leading-none [font-stretch:75%]">
          {title}
        </h1>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </main>
  );
}
