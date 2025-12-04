import { ExternalLink, FolderGit2, Code2 } from "lucide-react";
import { projects } from "@/lib/data";
import { AnimatedSection, AnimatedCard } from "@/components/AnimatedSection";

export const metadata = {
  title: "Projects | Ankur Kumar",
  description: "Full-stack projects showcasing secure REST APIs and scalable applications"
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-12">
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            Projects
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            Full-stack applications built with modern technologies, focusing on security, scalability, and user experience.
          </p>
        </AnimatedSection>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <AnimatedCard key={project.id} delay={0.2 + i * 0.1}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-2xl border border-slate-800 bg-slate-900/50 p-8 transition-all hover:border-sky-500/50 hover:shadow-2xl hover:shadow-sky-500/20"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="rounded-xl bg-sky-500/10 p-3">
                    <FolderGit2 className="h-8 w-8 text-sky-400" />
                  </div>
                  <ExternalLink className="h-6 w-6 text-slate-500 transition-all group-hover:scale-110 group-hover:text-sky-400" />
                </div>

                <h2 className="mb-3 text-2xl font-bold text-white">
                  {project.name}
                </h2>
                
                <p className="mb-6 text-slate-400">
                  {project.description}
                </p>

                <div className="mb-6 space-y-2">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex gap-2 text-sm text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 ring-1 ring-inset ring-sky-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </div>
  );
}
