import { Award, ExternalLink } from "lucide-react";
import { certificates } from "@/lib/data";
import { AnimatedSection, AnimatedCard } from "@/components/AnimatedSection";

export const metadata = {
  title: "Certificates | Ankur Kumar",
  description: "Professional certifications in programming and cloud computing"
};

export default function CertificatesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-12">
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            Certifications
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            Professional credentials demonstrating expertise in programming languages and cloud technologies. Click any certificate to view the full document.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            <AnimatedCard key={cert.id} delay={0.2 + i * 0.1}>
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-slate-800 bg-slate-900/50 p-8 transition-all hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="rounded-xl bg-sky-500/10 p-3">
                    <Award className="h-8 w-8 text-sky-400" />
                  </div>
                  <ExternalLink className="h-5 w-5 text-slate-500 transition-all group-hover:scale-110 group-hover:text-sky-400" />
                </div>

                <h2 className="mb-2 text-xl font-bold text-white">
                  {cert.title}
                </h2>
                
                <p className="text-sm text-slate-400">
                  Issued by <span className="font-medium text-sky-400">{cert.issuer}</span>
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm text-sky-300">
                  <span>View Certificate</span>
                  <ExternalLink className="h-4 w-4" />
                </div>
              </a>
            </AnimatedCard>
          ))}
        </div>

        <AnimatedSection delay={0.6} className="mt-12">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center">
            <p className="text-slate-300">
              Looking to verify a certificate? Click on any card above to view the official document.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
