import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RetroWindow } from "@/components/desktop/RetroWindow";
import { CASE_STUDIES } from "@/lib/content";
import { bevelIn, bevelOut, chip, pixelHeading, sectionLabel, win98Button } from "@/lib/retro-styles";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return {};
  return { title: cs.title, description: `${cs.subtitle} — ${cs.tagline}` };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) notFound();

  return (
    <RetroWindow title={`${cs.title}`} emoji={cs.emoji} width={820}>
      <div style={{ ...bevelOut, padding: 12 }}>
        <h1 style={{ ...pixelHeading, fontSize: 15, margin: 0 }}>
          {cs.emoji} {cs.title}
        </h1>
        <div style={{ fontSize: 18, marginTop: 6 }}>{cs.subtitle}</div>
        <div style={{ fontSize: 16, color: "#ff1493", marginTop: 4 }}>“{cs.tagline}”</div>
      </div>

      <div style={sectionLabel}>CONTEXT</div>
      <p style={{ fontSize: 18, lineHeight: 1.45, margin: 0 }}>{cs.context}</p>

      <div style={sectionLabel}>THE PROBLEM</div>
      <ul style={{ fontSize: 18, lineHeight: 1.45, margin: 0, paddingLeft: 22 }}>
        {cs.problem.map((p) => (
          <li key={p.slice(0, 24)} style={{ marginBottom: 6 }}>
            {p}
          </li>
        ))}
      </ul>

      <div style={sectionLabel}>WHAT I DID</div>
      <ul style={{ fontSize: 18, lineHeight: 1.45, margin: 0, paddingLeft: 22 }}>
        {cs.whatIDid.map((p) => (
          <li key={p.slice(0, 24)} style={{ marginBottom: 6 }}>
            {p}
          </li>
        ))}
      </ul>

      <div style={sectionLabel}>SHIPPED &amp; OUTCOME</div>
      <div style={{ ...bevelIn, padding: "10px 12px", background: "#f0fff0" }}>
        <ul style={{ fontSize: 18, lineHeight: 1.45, margin: 0, paddingLeft: 22 }}>
          {cs.outcome.map((p) => (
            <li key={p.slice(0, 24)} style={{ marginBottom: 6 }}>
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div style={sectionLabel}>STACK.CFG</div>
      <div>
        {cs.stack.map((s) => (
          <span key={s} style={chip}>
            {s}
          </span>
        ))}
      </div>

      <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
        {cs.links?.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" style={win98Button}>
            {l.label}
          </a>
        ))}
        <Link href="/work" style={win98Button}>
          ⬅ Back to My Work
        </Link>
      </div>
    </RetroWindow>
  );
}
