import { notFound } from "next/navigation";
import Link from "next/link";
import { FaCheckCircle } from "react-icons/fa";
import { realizationsData } from "../realizationsData";
import GaleriaClient from "./GaleriaClient";
import AnimatedButton from "../../../components/More/AnimatedButton";
import classes from "./page.module.scss";

export async function generateStaticParams() {
  if (!realizationsData || !Array.isArray(realizationsData)) {
    return [];
  }

  return realizationsData.map((realization) => ({
    slug: realization.id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  if (!slug) {
    return {
      title: "Nie znaleziono strony",
      description: "Brak identyfikatora realizacji.",
    };
  }

  const realization = realizationsData.find(
    (item) => item && item.id && item.id.toLowerCase() === slug.toLowerCase(),
  );

  if (!realization) {
    return {
      title: "Nie znaleziono strony",
      description: "Strona, której szukasz, nie istnieje.",
    };
  }

  const ogImageSrc =
    typeof realization.image === "object" && realization.image !== null
      ? realization.image.src
      : realization.image || "/og/logo-2kdetailing-opole.png";

  const ogImageWidth =
    typeof realization.image === "object" && realization.image !== null
      ? realization.image.width || 1200
      : 1200;

  const ogImageHeight =
    typeof realization.image === "object" && realization.image !== null
      ? realization.image.height || 630
      : 630;

  const title = `Galeria: ${realization.description}`;
  const description =
    realization.seoDescription ||
    `Szczegółowa galeria zdjęć z realizacji usługi: ${realization.description} w 2K Auto Detailing w Opolu.`;

  const url = `/galeria/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description,
      images: [
        {
          url: ogImageSrc,
          width: ogImageWidth,
          height: ogImageHeight,
          alt: `Galeria zdjęć z realizacji usługi: ${realization.description}`,
        },
      ],
    },
  };
}

export default async function GaleriaStronaPage({ params }) {
  const { slug } = await params;

  if (!slug) {
    notFound();
  }

  const realization = realizationsData.find(
    (item) => item && item.id && item.id.toLowerCase() === slug.toLowerCase(),
  );

  if (!realization) {
    notFound();
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Strona Główna",
        item: "https://www.2kdetailing.opole.pl/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Galeria",
        item: "https://www.2kdetailing.opole.pl/galeria",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: realization.description,
        item: `https://www.2kdetailing.opole.pl/galeria/${slug}`,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <GaleriaClient realization={realization} />

      {realization.intro && (
        <section className={classes.seoDetails}>
          <div className={classes.seoDetails__inner}>
            <div className={classes.seoDetails__grid}>
              <div className={classes.seoDetails__copy}>
                <h2>
                  {realization.description} – realizacje 2K Auto Detailing Opole
                </h2>
                {realization.intro.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {realization.highlights && realization.highlights.length > 0 && (
                <div className={classes.seoDetails__highlightsBox}>
                  <ul className={classes.seoDetails__list}>
                    {realization.highlights.map((item, idx) => (
                      <li key={idx}>
                        <FaCheckCircle
                          className={classes.seoDetails__checkIcon}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className={classes.seoDetails__actions}>
              {realization.serviceHref && (
                <AnimatedButton
                  href={realization.serviceHref}
                  className={classes.seoDetails__primaryLink}
                >
                  {realization.serviceLabel || `Sprawdź usługę: ${realization.description}`}
                </AnimatedButton>
              )}
              <div className={classes.seoDetails__secondaryGroup}>
                <Link href="/cennik" className={classes.seoDetails__secondaryLink}>
                  Sprawdź cennik
                </Link>
                <Link href="/kontakt" className={classes.seoDetails__secondaryLink}>
                  Umów bezpłatną wycenę
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
