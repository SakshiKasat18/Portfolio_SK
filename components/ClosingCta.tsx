import SectionWrapper from "@/components/SectionWrapper";
import { siteData } from "@/data/site";

const actions = [
  { label: "Email", href: siteData.links.email },
  { label: "LinkedIn", href: siteData.links.linkedin },
  { label: "GitHub", href: siteData.links.github }
];

export default function ClosingCta() {
  return (
    <SectionWrapper id="footer" className="pt-6 pb-12 sm:pt-7 sm:pb-14">
      <div className="relative overflow-hidden rounded-3xl border border-white/25 bg-white/[0.1] p-7 shadow-[0_0_0_1px_rgba(148,163,184,0.16),0_12px_30px_rgba(15,23,42,0.28)] backdrop-blur-md sm:p-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_28%,rgba(34,211,238,0.14),transparent_40%),radial-gradient(circle_at_85%_70%,rgba(167,139,250,0.12),transparent_42%)]" />
        <div className="relative space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Let&apos;s connect &amp; build</h2>
            <p className="text-sm text-slate-200 sm:text-base">
              If you&apos;re into open source, systems, or building thoughtful products — I&apos;d love to talk.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target={action.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={action.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
              >
                {action.label}
              </a>
            ))}
          </div>

          <p className="text-xs text-slate-300/90">© 2026 Sakshi Kasat. All rights reserved.</p>
        </div>
      </div>
    </SectionWrapper>
  );
}
