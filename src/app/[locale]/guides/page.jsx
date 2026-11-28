import Image from "next/image";
import { Link } from "@/i18n/routing";
import guides from "@/components/data/guides";
import { buildAlternates, localizedUrl, ogLocale, OG_IMAGE, pick } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isAz = locale === "az";
  const title = pick(locale, { en: "Gabala Travel Guides | Area36", az: "Qəbələ Bələdçisi | Area36", ru: "Путеводитель по Габале | Area36" });
  const description = pick(locale, { en: "What to do in Gabala, how to choose a villa and how to get from Baku to Gabala: Area36 travel guides.", az: "Qəbələdə nə etməli, villa necə seçilir və Bakıdan Qəbələyə necə getmək olar: Area36 səyahət bələdçiləri.", ru: "Чем заняться в Габале, как выбрать виллу и как добраться из Баку в Габалу: путеводители Area36." });
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, "/guides"),
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    openGraph: {
      type: "website",
      siteName: "Area36",
      title,
      description,
      url: localizedUrl(locale, "/guides"),
      locale: ogLocale(locale),
      images: [OG_IMAGE],
    },
  };
}

export default async function GuidesPage({ params }) {
  const { locale } = await params;
  const isAz = locale === "az";

  return (
    <div>
      {/* Hero band */}
      <section className="relative isolate overflow-hidden bg-[#1c1a17] text-[#ebe7d8]">
        <Image
          src="/images/ui/guides-hero.webp"
          alt={pick(locale, { en: "Autumn mountains and a cable car in Gabala at sunrise", az: "Qəbələdə dan çağı payız dağları və kanat yolu", ru: "Осенние горы и канатная дорога в Габале на рассвете" })}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[25%_50%] sm:object-center"
        />
        <div className="relative mx-auto flex min-h-[18.5rem] max-w-7xl flex-col items-center justify-center px-4 py-14 text-center sm:min-h-[22.875rem] sm:py-20 xl:px-0">
          <h1 className="text-3xl font-bold text-white sm:text-5xl [text-shadow:0_2px_8px_rgba(0,0,0,0.7)]">
            {pick(locale, { en: "Gabala travel guides", az: "Qəbələ bələdçisi", ru: "Путеводитель по Габале" })}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 pb-4 sm:px-0 sm:pt-10">
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => {
            const c = g[locale] || g.en;
            return (
              <li key={g.slug} className="border-t border-[#e0dcd4]">
                <Link href={`/guides/${g.slug}`} className="group block py-6 sm:py-8">
                  <h2 className="text-xl font-bold leading-snug text-gray-900 group-hover:text-[#2d4a2b]">{c.title}</h2>
                  <p className="mt-2 leading-relaxed text-gray-600">{c.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#2d4a2b]">
                    {pick(locale, { en: "Read guide", az: "Bələdçini oxu", ru: "Читать" })}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
