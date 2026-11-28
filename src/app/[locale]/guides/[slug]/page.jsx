import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import guides, { GUIDE_HOMES } from "@/components/data/guides";
import homes from "@/components/data/homes";
import { SITE_URL, OG_IMAGE, buildAlternates, localizedUrl, ogLocale, pick } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return ["en", "az", "ru"].flatMap((locale) => guides.map((g) => ({ locale, slug: g.slug })));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return { title: "Not found", robots: { index: false, follow: false } };
  const c = guide[locale] || guide.en;
  return {
    title: { absolute: c.metaTitle },
    description: c.description,
    alternates: buildAlternates(locale, `/guides/${slug}`),
    twitter: { card: "summary_large_image", title: c.metaTitle, description: c.description, images: [OG_IMAGE.url] },
    openGraph: {
      type: "article",
      siteName: "Area36",
      title: c.metaTitle,
      description: c.description,
      url: localizedUrl(locale, `/guides/${slug}`),
      locale: ogLocale(locale),
      images: [OG_IMAGE],
    },
  };
}

export default async function GuidePage({ params }) {
  const { locale, slug } = await params;
  const isAz = locale === "az";
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return notFound();
  const c = guide[locale] || guide.en;
  const url = localizedUrl(locale, `/guides/${slug}`);

  // Next 3 guides after the current one (wraps around), for internal linking
  const idx = guides.findIndex((g) => g.slug === slug);
  const related = [1, 2, 3].map((n) => guides[(idx + n) % guides.length]).filter((g) => g.slug !== slug);

  const featured = (guide.homes || GUIDE_HOMES).map((s) => homes.find((h) => h.slug === s)).filter(Boolean);
  const titles = {};
  for (const h of featured) {
    const tHome = await getTranslations({ locale, namespace: `Homes.${h.slug}` });
    titles[h.slug] = tHome("title");
  }

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: c.title,
      description: c.description,
      inLanguage: locale,
      mainEntityOfPage: url,
      image: OG_IMAGE.url,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: pick(locale, { en: "Home", az: "Ana səhifə", ru: "Главная" }), item: localizedUrl(locale) },
        { "@type": "ListItem", position: 2, name: pick(locale, { en: "Guides", az: "Bələdçi", ru: "Путеводители" }), item: localizedUrl(locale, "/guides") },
        { "@type": "ListItem", position: 3, name: c.title, item: url },
      ],
    },
  ];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero band (same image and style as the guides list) */}
      <section className="relative isolate overflow-hidden bg-[#1c1a17] text-[#ebe7d8]">
        <Image
          src="/images/ui/guides-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[25%_50%] sm:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-black/35" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[15rem] max-w-4xl flex-col items-center justify-center px-4 py-12 text-center sm:min-h-[18rem] sm:py-16">
          <h1 className="text-3xl font-bold text-white sm:text-4xl [text-shadow:0_2px_8px_rgba(0,0,0,0.7)]">{c.title}</h1>
        </div>
      </section>

      <article className="mx-auto max-w-7xl px-4 pt-8 pb-4 sm:px-0 sm:pt-10">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href="/" className="hover:text-[#2d4a2b] hover:underline">
                {pick(locale, { en: "Home", az: "Ana səhifə", ru: "Главная" })}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/guides" className="hover:text-[#2d4a2b] hover:underline">
                {pick(locale, { en: "Guides", az: "Bələdçi", ru: "Путеводители" })}
              </Link>
            </li>
          </ol>
        </nav>

        <div className="space-y-10 text-gray-700 leading-relaxed">
          {c.intro && <p className="max-w-3xl text-xl text-gray-800">{c.intro}</p>}

          <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {c.sections.map((s) => (
              <section key={s.h} className="border-t border-[#e0dcd4] py-6 sm:py-8">
                <h2 className="text-xl font-bold leading-snug text-gray-900 mb-3">{s.h}</h2>
                <div className="space-y-3 text-gray-600">
                  {s.p.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <section className="rounded-2xl border border-[#e0dcd4] bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{c.cta}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {featured.map((h) => (
                <li key={h.slug}>
                  <Link href={`/${h.slug}`} className="block group">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                      <Image
                        src={h.images[0]}
                        alt={titles[h.slug]}
                        fill
                        sizes="(max-width: 640px) 100vw, 300px"
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="block mt-3 text-lg font-bold leading-snug text-gray-900 group-hover:text-[#2d4a2b]">
                      {titles[h.slug]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              {pick(locale, { en: "More guides", az: "Digər bələdçilər", ru: "Другие путеводители" })}
            </h2>
            <ul className="grid gap-x-10 sm:grid-cols-3">
              {related.map((g) => {
                const rc = g[locale] || g.en;
                return (
                  <li key={g.slug} className="border-t border-[#e0dcd4]">
                    <Link href={`/guides/${g.slug}`} className="group block py-4">
                      <span className="block text-lg font-bold leading-snug text-gray-900 group-hover:text-[#2d4a2b]">{rc.title}</span>
                      <span className="mt-1 block text-base text-gray-600">{rc.description}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-base">
              <Link href="/tours-transfers" className="underline">
                {pick(locale, { en: "Tours & transfers", az: "Tur və transferlər", ru: "Туры и трансферы" })}
              </Link>
              {" · "}
              <Link href="/guides" className="underline">
                {pick(locale, { en: "All guides", az: "Bütün bələdçilər", ru: "Все путеводители" })}
              </Link>
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
