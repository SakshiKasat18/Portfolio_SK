import SectionWrapper from "@/components/SectionWrapper";

type ProjectCard = {
  title: string;
  description: string;
  stack: string[];
};

const projects: ProjectCard[] = [
  {
    title: "Loci — MVP ready · In progress",
    description:
      "Loci is an audio-first spatial companion that responds to where you are, turning physical movement into contextual stories without demanding screen interaction.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"]
  },
  {
    title: "CodeGalaxy — MVP ready",
    description:
      "CodeGalaxy is a productivity web application that visualizes focus sessions as celestial objects, using a Flask–MongoDB backend and a Canvas-based galaxy interface to make progress tangible.",
    stack: ["Flask", "MongoDB", "Canvas API", "JavaScript"]
  },
  {
    title: "AI-Native Job Board — In progress",
    description:
      "Built an AI-native job board concept that reinterprets traditional job descriptions into tasks, skills, and expected outcomes using a browser plugin and backend AI.",
    stack: ["JavaScript (Browser Extension)", "Python (Flask)", "LLM APIs", "HTML", "CSS"]
  },
  {
    title: "GestureInk — In progress",
    description:
      "GestureInk is a gesture-controlled doodling system that transforms hand movements into smooth, expressive strokes using real-time computer vision and motion filtering.",
    stack: ["Python", "OpenCV", "MediaPipe", "NumPy"]
  }
];

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <div className="relative space-y-6">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-16 top-2 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="absolute -left-14 bottom-2 h-48 w-48 rounded-full bg-violet-300/10 blur-3xl" />
        </div>

        <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-200/90">Projects</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-white/10 bg-slate-900/55 p-5 transition duration-200 hover:-translate-y-1 hover:border-cyan-300/45 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.22),0_14px_32px_rgba(34,211,238,0.12)]"
            >
              <h3 className="text-lg font-semibold text-white">{project.title}</h3>

              <p className="mt-3 text-sm text-slate-300">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-slate-200">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-cyan-200/90">Open Source Contributions</h3>
          <p className="mt-2 text-sm text-slate-300">
            Contributing through Summer of Bitcoin, focusing on understanding large production codebases, test infrastructure,
            and contributor workflows.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-slate-200">Bitcoin Core</span>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-slate-200">Angor</span>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
