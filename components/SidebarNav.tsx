"use client";

import { Home, UserRound, Wrench, FolderGit2, Sticker } from "lucide-react";
import { useActiveSection } from "@/lib/useActiveSection";
import { sectionIds } from "@/data/site";
import { cn } from "@/lib/utils";

const items = [
  { id: "intro", label: "Home", icon: Home },
  { id: "about", label: "About", icon: UserRound },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "footer", label: "Connect", icon: Sticker }
];

function NavButtons({ activeId, showTooltips }: { activeId: string; showTooltips?: boolean }) {
  return (
    <>
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;

        return (
          <div key={item.id} className="group relative flex items-center">
            <a
              href={`#${item.id}`}
              aria-label={item.label}
              className={cn(
                "rounded-xl border border-white/10 p-3 text-slate-300 transition-all hover:border-cyan-300/40 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900/90",
                isActive && "border-cyan-300/60 bg-cyan-400/10 text-cyan-200 shadow-glow"
              )}
            >
              <Icon size={18} strokeWidth={2} />
            </a>
            {showTooltips && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-full ml-2 whitespace-nowrap rounded-full border border-white/20 bg-slate-900/75 px-2.5 py-1 text-xs font-medium text-slate-100 opacity-0 shadow-[0_8px_20px_rgba(15,23,42,0.35)] backdrop-blur-md transition duration-200 ease-out translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100"
              >
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </>
  );
}

export default function SidebarNav() {
  const activeId = useActiveSection(sectionIds);

  return (
    <>
      <nav className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-3 backdrop-blur md:flex">
        <NavButtons activeId={activeId} showTooltips />
      </nav>
      <nav className="fixed inset-x-0 bottom-4 z-30 mx-auto flex w-[calc(100%-2rem)] max-w-md items-center justify-around rounded-2xl border border-white/10 bg-slate-900/85 p-2 backdrop-blur md:hidden">
        <NavButtons activeId={activeId} />
      </nav>
    </>
  );
}
