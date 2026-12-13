import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { LIVE_PROJECTS } from "@/lib/constants";
import { Navbar } from "@/app/components/layout/navbar";
import { Footer } from "@/app/components/layout/footer";
import { ProjectPreview } from "@/app/components/ui/project-preview";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return LIVE_PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = LIVE_PROJECTS.find((x) => x.id === slug);
  if (!p) return {};
  const title = `${p.name} | Case Study | itWADURA`;
  const url = `/work/${p.id}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { title, description: p.summary, url, type: "website", siteName: "itWADURA" },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const idx = LIVE_PROJECTS.findIndex((x) => x.id === slug);
  if (idx === -1) notFound();
  const p = LIVE_PROJECTS[idx];
  const next = LIVE_PROJECTS[(idx + 1) % LIVE_PROJECTS.length];

  const story = [
    { label: "The Challenge", text: p.challenge },
    { label: "Our Solution", text: p.solution },
    { label: "The Result", text: p.result },
  ].filter((s) => s.text);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111827]">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-32 lg:px-8">
        <Link href="/#work" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#193b63] hover:underline">
          <ArrowLeft className="h-4 w-4" /> All work
        </Link>

        <header className="mt-8 max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#193b63]">{p.type}</span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
            <span className="gradient-text">{p.name}</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#4b5563]">{p.summary}</p>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 btn-cta inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
          >
            Visit live site <ArrowUpRight className="h-4 w-4" />
          </a>
        </header>

        <div className="mt-12 overflow-hidden rounded-3xl border border-[rgba(17,24,39,0.08)] shadow-[0_30px_70px_-30px_rgba(25,59,99,0.3)]">
          <div className="flex items-center gap-2 border-b border-[rgba(17,24,39,0.07)] bg-[#f7f9fc] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]/80" />
            <span className="ml-3 rounded-md border border-[rgba(17,24,39,0.06)] bg-white px-3 py-1 font-mono text-[11px] text-[#6b7280]">
              {p.domain}
            </span>
          </div>
          <div
            className="relative aspect-[16/9]"
            style={{ background: `linear-gradient(135deg, ${p.accent[0]}, ${p.accent[1]})` }}
          >
            {p.image ? (
              <Image src={p.image} alt={`${p.name} screenshot`} fill sizes="1100px" className="object-cover object-top" priority />
            ) : (
              <div className="absolute inset-0 p-8 sm:p-14">
                <ProjectPreview kind={p.preview} />
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight">What we delivered</h2>
            <ul className="mt-6 space-y-3">
              {[...p.delivered, ...p.highlights].filter((v, i, a) => a.indexOf(v) === i).map((d) => (
                <li key={d} className="flex items-center gap-3 text-sm font-medium">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#8ccff0] bg-[#f0f8fc]">
                    <Check className="h-3 w-3 text-[#193b63]" />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
            {story.map((s) => (
              <div key={s.label} className="mt-10">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#193b63]">{s.label}</h3>
                <p className="mt-2 leading-relaxed text-[#4b5563]">{s.text}</p>
              </div>
            ))}
          </section>
          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-[rgba(17,24,39,0.08)] bg-[#f7f9fc] p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Project type</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-[rgba(17,24,39,0.08)] bg-white px-3 py-1 text-xs font-medium text-[#193b63]">
                    {t}
                  </span>
                ))}
              </div>
              <Link href="/#contact" className="mt-8 btn-cta flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white">
                Get a quote for something similar <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        <Link
          href={`/work/${next.id}`}
          className="lift-card mt-20 flex items-center justify-between rounded-3xl border border-[rgba(17,24,39,0.08)] bg-white p-8"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#6b7280]">Next project</span>
            <p className="mt-1 text-2xl font-bold tracking-tight">{next.name}</p>
          </div>
          <ArrowUpRight className="h-6 w-6 text-[#193b63]" />
        </Link>
      </main>
      <Footer />
    </div>
  );
}
