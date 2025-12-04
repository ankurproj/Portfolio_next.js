import Link from "next/link";
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Award, FolderGit2 } from "lucide-react";
import { personalInfo, experience, projects, certificates, skills } from "@/lib/data";
import { AnimatedSection, AnimatedCard } from "@/components/AnimatedSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <AnimatedSection className="mb-20 text-center">
          <div className="mb-4">
            <span className="inline-block rounded-full bg-sky-500/10 px-4 py-1 text-xs font-medium text-sky-400 ring-1 ring-inset ring-sky-500/20">
              {personalInfo.role}
            </span>
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {personalInfo.name}
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-300">
            {personalInfo.summary}
          </p>
          
          {/* Contact Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-sky-500/30 transition-all hover:bg-sky-400 hover:shadow-xl"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-300 transition-all hover:border-sky-500 hover:text-sky-400"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-300 transition-all hover:border-sky-500 hover:text-sky-400"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1">
              <Phone className="h-4 w-4" />
              {personalInfo.phone}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {experience.location}
            </span>
          </div>
        </AnimatedSection>

        {/* Current Role */}
        <AnimatedSection delay={0.2} className="mb-20">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 backdrop-blur-sm">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">{experience.role}</h2>
                <p className="text-sky-400">{experience.company}</p>
              </div>
              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400 ring-1 ring-inset ring-green-500/20">
                {experience.period}
              </span>
            </div>
            <ul className="space-y-2">
              {experience.highlights.map((highlight, i) => (
                <li key={i} className="flex gap-2 text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        {/* Featured Projects */}
        <AnimatedSection delay={0.3} className="mb-20">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
            <Link
              href="/projects"
              className="flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
            >
              View All
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.slice(0, 2).map((project, i) => (
              <AnimatedCard key={project.id} delay={0.4 + i * 0.1}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-all hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <FolderGit2 className="h-8 w-8 text-sky-400" />
                    <ExternalLink className="h-5 w-5 text-slate-500 transition-colors group-hover:text-sky-400" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="mb-4 text-sm text-slate-400">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-sky-500/10 px-3 py-1 text-xs text-sky-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </a>
              </AnimatedCard>
            ))}
          </div>
        </AnimatedSection>

        {/* Skills Preview */}
        <AnimatedSection delay={0.5} className="mb-20">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-white">Skills</h2>
            <Link
              href="/skills"
              className="flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
            >
              View All
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Languages", items: skills.languages },
              { title: "Frameworks", items: skills.frameworks },
              { title: "Databases", items: skills.databases },
              { title: "Tools", items: skills.tools }
            ].map((category, i) => (
              <AnimatedCard key={category.title} delay={0.6 + i * 0.1}>
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
                  <h3 className="mb-4 text-sm font-semibold text-slate-300">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {category.items.slice(0, 4).map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <div key={skill.name} className="group transition-transform hover:scale-110">
                          <SkillIcon 
                            className="h-6 w-6" 
                            style={{ color: skill.color }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </AnimatedSection>

        {/* Certificates Preview */}
        <AnimatedSection delay={0.7}>
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-white">Certifications</h2>
            <Link
              href="/certificates"
              className="flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
            >
              View All
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, i) => (
              <AnimatedCard key={cert.id} delay={0.8 + i * 0.1}>
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-all hover:border-sky-500/50"
                >
                  <Award className="mb-4 h-8 w-8 text-sky-400" />
                  <h3 className="mb-1 font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-400">{cert.issuer}</p>
                </a>
              </AnimatedCard>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
