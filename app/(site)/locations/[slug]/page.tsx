import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { locations } from "@/content/locations";
import { services } from "@/content/site";
import { getSettings } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const location = locations.find((l) => l.slug === slug);
  if (!location) return {};

  const url = `/locations/${slug}`;
  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url,
      type: "website",
      images: ["/opengraph-image"],
    },
  };
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const location = locations.find((l) => l.slug === slug);
  if (!location) notFound();

  const settings = await getSettings();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: location.metaTitle,
    description: location.metaDescription,
    url: `https://summeretal.com/locations/${slug}`,
    areaServed: { "@type": "City", name: location.city },
    provider: {
      "@type": "Organization",
      name: settings.name,
      url: "https://summeretal.com",
      email: settings.email,
      telephone: settings.phoneHref,
      address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="grain border-b border-line bg-ink py-20 sm:py-24 lg:py-28">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">
              {location.city}, UAE
            </p>
            <h1 className="font-display text-4xl leading-tight sm:text-5xl">
              {location.headline}
            </h1>
            {location.intro.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-6 text-base leading-relaxed text-paper/75 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton href="/book">Book a Talent</MagneticButton>
              <MagneticButton href="/talent" variant="outline">
                Register — Talent / Creative
              </MagneticButton>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-line bg-ink-soft py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="What we do" title={`Working with us in ${location.city}.`} />
          <div className="mt-12 grid grid-cols-1 gap-5 min-[700px]:grid-cols-3">
            {location.offerings.map((offering) => (
              <div key={offering.title} className="rounded-sm border border-line bg-ink p-6">
                <h3 className="font-display text-lg">{offering.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">{offering.body}</p>
              </div>
            ))}
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className="focus-ring text-accent underline underline-offset-4"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-ink py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Questions" title="Good to know." />
          <dl className="mt-10 max-w-3xl divide-y divide-[color:var(--raw-line)]">
            {location.faqs.map((faq) => (
              <div key={faq.question} className="py-6">
                <dt className="font-display text-lg">{faq.question}</dt>
                <dd className="mt-2 text-base leading-relaxed text-paper/70">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
