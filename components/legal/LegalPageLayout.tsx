import type { ReactNode } from "react";

type LegalPageLayoutProps = {
  title: string;
  lastUpdated: string;
  sections: { id: string; title: string }[];
  children: ReactNode;
};

export default function LegalPageLayout({
  title,
  lastUpdated,
  sections,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="bg-slate-50/70">
      <header className="border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
            Blinzone policies
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-indigo-950 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-zinc-500">
            Last updated: {lastUpdated}
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 lg:px-8">
        <aside className="h-fit rounded-2xl border border-blue-100 bg-white p-5 shadow-sm lg:sticky lg:top-40">
          <h2 className="text-sm font-bold text-indigo-950">On this page</h2>
          <nav aria-label={`${title} sections`} className="mt-3">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex rounded-lg px-2.5 py-2 text-sm text-zinc-600 transition hover:bg-blue-50 hover:text-blue-800 focus-visible:bg-blue-50 focus-visible:text-blue-800 lg:w-full"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="min-w-0 space-y-4">{children}</article>
      </div>
    </div>
  );
}
