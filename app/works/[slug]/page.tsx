import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Contact } from "@/components/Contact";
import { Nav } from "@/components/Nav";
import { ProjectDetail } from "@/components/ProjectDetail";
import { getProject, projects } from "@/data/projects";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { images: [{ url: project.cover.src }] },
  };
}

export default async function WorkPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <Nav />
      <main id="main">
        <div className="px-6 pt-24 md:px-12 print:hidden">
          <Link href="/#works" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden /> All works
          </Link>
        </div>
        <div className="-mt-16">
          <ProjectDetail project={project} />
        </div>
        {next.slug !== project.slug && (
          <Link
            href={`/works/${next.slug}`}
            className="group flex items-center justify-between border-t border-line px-6 py-12 md:px-12 print:hidden"
          >
            <span>
              <span className="block text-xs uppercase tracking-[0.2em] text-muted">Next project</span>
              <span className="text-4xl font-semibold tracking-tight">{next.title}</span>
            </span>
            <ArrowRight className="size-8 transition-transform group-hover:translate-x-2" aria-hidden />
          </Link>
        )}
      </main>
      <Contact />
    </>
  );
}
