import { Code2, Database, Wrench, Box } from "lucide-react";
import { skills, coreCompetencies } from "@/lib/data";
import { AnimatedSection, AnimatedCard } from "@/components/AnimatedSection";

export const metadata = {
  title: "Skills | Ankur Kumar",
  description: "Technical skills and expertise in full-stack development"
};

const categoryConfig = {
  languages: { icon: Code2, color: "sky", title: "Languages" },
  frameworks: { icon: Box, color: "purple", title: "Frameworks" },
  databases: { icon: Database, color: "green", title: "Databases" },
  tools: { icon: Wrench, color: "orange", title: "Tools & IDEs" }
};

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-12">
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            Skills & Expertise
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            A comprehensive toolkit for building secure, scalable full-stack applications with modern technologies.
          </p>
        </AnimatedSection>

        <div className="grid gap-8 lg:grid-cols-2">
          {Object.entries(skills).map(([category, items], categoryIndex) => {
            const config = categoryConfig[category];
            const Icon = config.icon;

            return (
              <AnimatedCard key={category} delay={0.2 + categoryIndex * 0.1}>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8">
                  <div className="mb-6 flex items-center gap-4">
                    <div className={`rounded-xl bg-${config.color}-500/10 p-3`}>
                      <Icon className={`h-8 w-8 text-${config.color}-400`} />
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      {config.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {items.map((skill, i) => {
                      const SkillIcon = skill.icon;
                      return (
                        <div
                          key={skill.name}
                          className="group rounded-lg border border-slate-800 bg-slate-950/50 p-4 transition-all hover:border-sky-500/50 hover:bg-slate-800/50"
                        >
                          <div className="flex flex-col items-center gap-2">
                            <SkillIcon 
                              className="h-8 w-8 transition-colors group-hover:scale-110" 
                              style={{ color: skill.color }}
                            />
                            <p className="text-center text-sm font-medium text-slate-200 group-hover:text-sky-300">
                              {skill.name}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </AnimatedCard>
            );
          })}
        </div>

        <AnimatedSection delay={0.6} className="mt-12">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8">
            <h3 className="mb-6 text-xl font-bold text-white">
              Core Competencies
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {coreCompetencies.map((competency) => {
                const CompetencyIcon = competency.icon;
                return (
                  <div
                    key={competency.name}
                    className="group rounded-lg border border-slate-800 bg-slate-950/50 p-4 transition-all hover:border-sky-500/50 hover:bg-slate-800/50"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <CompetencyIcon 
                        className="h-8 w-8 transition-transform group-hover:scale-110" 
                        style={{ color: competency.color }}
                      />
                      <p className="text-center text-sm font-medium text-slate-200 group-hover:text-sky-300">
                        {competency.name}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
