import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { claimText } from "@/content/claims";
import { pageMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "About JK Advisory and our team",
  description:
    "An experienced agri-biologicals team in Coimbatore: Ph.D. Biotechnology (2015), ISO 15189 internal auditor (2020), 11+ years in the field.",
  path: "/about",
});

export default function AboutPage() {
  const phd = claimText("phd");
  const exp = claimText("exp");
  const iso = claimText("iso15189");
  const korea = claimText("korea");
  // TODO(confirm): nabl team claim
  // TODO(confirm): publication count
  return (
    <article className="mx-auto max-w-6xl px-4 py-10 [&>*]:max-w-3xl">
      <JsonLd
        data={webPageSchema({
          name: "About JK Advisory",
          description: site.promise,
          path: "/about",
          type: "AboutPage",
        })}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <h1 className="mt-4 font-serif text-3xl md:text-4xl">A small team, on purpose</h1>
      <p data-answer className="mt-4 text-lg text-[var(--muted)]">
        JK Advisory is a small, experienced agri-biologicals team. We keep the team deliberately small so that every client works directly with the senior people who do the work. Based in Coimbatore — close to TNAU, the coconut belt and Western Ghats plantations — we serve clients across India.
      </p>
      <h2 className="mt-8 font-serif text-xl md:text-2xl">Our team&apos;s credentials</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        {phd ? <li>{phd}</li> : null}
        {exp ? <li>{exp}</li> : null}
        {korea ? <li>{korea}</li> : null}
        {iso ? <li>{iso}.</li> : null}
      </ul>
      <h2 className="mt-8 font-serif text-xl md:text-2xl">Today</h2>
      <p className="mt-2 text-[var(--muted)]">
        JK Advisory works from Coimbatore as an experienced team for production, dossiers and next-generation crop protection.
      </p>
      <h2 className="mt-8 font-serif text-xl md:text-2xl">Why we stay small</h2>
      <p className="mt-2 text-[var(--muted)]">
        You get the scientists, not juniors. The people on the diagnostic call are the people who will stand next to the fermenter or write the data roadmap. We take on only as much work as a small, experienced team can do well. An NDA is available before you share a strain or a batch record.
      </p>
      <div className="mt-10">
        <CtaBand prefill="Hi JK Advisory team, I would like to talk about working together." pageTitle="About" />
      </div>
    </article>
  );
}
