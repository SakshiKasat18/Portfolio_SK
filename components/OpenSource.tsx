import SectionWrapper from "@/components/SectionWrapper";
import { siteData } from "@/data/site";

export default function OpenSource() {
  return (
    <SectionWrapper id="oss">
      <div className="space-y-5">
        <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-200/90">Open Source</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {siteData.openSource.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-white/10 bg-slate-900/55 p-5 transition hover:-translate-y-0.5 hover:border-cyan-300/45"
            >
              <h3 className="text-lg font-semibold text-white">{item.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.status}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-slate-200">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                {item.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-slate-200 hover:border-violet-300/50 hover:text-violet-100"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
