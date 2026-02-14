import SidebarNav from "@/components/SidebarNav";
import Intro from "@/components/Intro";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ClosingCta from "@/components/ClosingCta";

export default function Page() {
  return (
    <main className="app-grid-bg relative min-h-screen text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_15%,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_25%_80%,rgba(167,139,250,0.1),transparent_30%)]" />
      <SidebarNav />
      <div className="relative md:ml-20">
        <Intro />
        <About />
        <Skills />
        <Projects />
        <ClosingCta />
      </div>
    </main>
  );
}
