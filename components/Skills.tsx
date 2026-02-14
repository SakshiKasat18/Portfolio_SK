import {
  Braces,
  Code2,
  Database,
  FileCode2,
  LayoutPanelTop,
  TerminalSquare,
  Wrench,
  type LucideIcon
} from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import { siteData } from "@/data/site";

type GroupCardProps = {
  title: string;
  items: string[];
  Icon: LucideIcon;
  variant: 1 | 2 | 3 | 4;
  showMiniIcons?: boolean;
};

function Illustration({ variant }: { variant: 1 | 2 | 3 | 4 }) {
  if (variant === 1) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-12 grayscale">
        <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-cyan-300/60 blur-2xl" />
        <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-violet-300/55 blur-2xl" />
        <div className="absolute right-8 top-8 h-16 w-16 rotate-12 rounded-lg border border-white/35" />
      </div>
    );
  }

  if (variant === 2) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-10 grayscale">
        <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-sky-300/60 blur-2xl" />
        <div className="absolute left-6 top-10 h-20 w-20 rounded-full border border-white/30" />
        <div className="absolute bottom-8 right-10 h-1 w-24 rotate-12 bg-white/40" />
      </div>
    );
  }

  if (variant === 3) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.11] grayscale">
        <div className="absolute -bottom-12 left-8 h-44 w-44 rounded-full bg-emerald-300/60 blur-2xl" />
        <div className="absolute right-6 top-10 h-20 w-20 rounded-2xl border border-white/30" />
        <div className="absolute bottom-4 right-5 h-12 w-12 rounded-full border border-white/35" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.1] grayscale">
      <div className="absolute -right-8 bottom-0 h-44 w-44 rounded-full bg-fuchsia-300/45 blur-2xl" />
      <div className="absolute left-6 top-8 h-14 w-28 rounded-full border border-white/30" />
      <div className="absolute right-8 top-12 h-14 w-14 rotate-6 rounded-xl border border-white/35" />
    </div>
  );
}

function GroupCard({ title, items, Icon, variant, showMiniIcons = false }: GroupCardProps) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-200 hover:-translate-y-1 hover:border-cyan-300/45 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.22),0_14px_32px_rgba(34,211,238,0.1)]">
      <Illustration variant={variant} />
      <div className="relative z-10 space-y-4">
        <div className="flex items-center gap-2.5">
          <Icon size={17} className="text-cyan-200" />
          <h3 className="text-sm uppercase tracking-[0.16em] text-cyan-200/90">{title}</h3>
        </div>

        {showMiniIcons ? (
          <div className="flex items-center gap-2 text-slate-300">
            <Code2 size={14} />
            <FileCode2 size={14} />
            <TerminalSquare size={14} />
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/15 bg-slate-800/75 px-3 py-1 text-sm text-slate-200 transition hover:border-cyan-300/45 hover:text-cyan-100"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="relative space-y-5">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute right-2 top-0 h-52 w-52 rounded-full bg-sky-300/10 blur-3xl" />
          <div className="absolute left-0 bottom-2 h-44 w-44 rounded-full bg-violet-300/10 blur-3xl" />
        </div>
        <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-200/90">Skills</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <GroupCard title="Languages" items={siteData.skills.languages} Icon={Braces} variant={1} showMiniIcons />
          <GroupCard title="Frameworks & Web" items={siteData.skills.frameworksWeb} Icon={LayoutPanelTop} variant={2} />
          <GroupCard title="Databases" items={siteData.skills.databases} Icon={Database} variant={3} />
          <GroupCard title="Tools & Software" items={siteData.skills.toolsSoftware} Icon={Wrench} variant={4} />
        </div>
      </div>
    </SectionWrapper>
  );
}
