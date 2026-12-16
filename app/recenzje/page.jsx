import Link from "next/link";
import { FaStar } from "react-icons/fa";
import ElfsightLazyWrapper from "../../components/More/ElfsightLazyWrapper";
import AnimatedButton from "../../components/More/AnimatedButton";
import { ALL_OPINIONS } from "../../components/More/BlogOpinions";
import classes from "./page.module.scss";

export const metadata = {
  title: "Opinie i Recenzje Klientów",
  description:
    "Sprawdź opinie klientów 2K Auto Detailing w Opolu. Poznaj oceny korekty lakieru, powłok ceramicznych, folii PPF i detailingu wnętrza.",
  alternates: { canonical: "/recenzje" },
  openGraph: {
    url: "/recenzje",
    title: "Opinie i Recenzje Klientów",
    description:
      "Autentyczne opinie kierowców korzystających z usług auto detailingu, korekty lakieru i aplikacji folii PPF w 2K Auto Detailing w Opolu.",
    images: [
      {
        url: "/og/logo-2kdetailing-opole.png",
        width: 1200,
        height: 630,
        alt: "Opinie klientów 2K Auto Detailing - Pranie tapicerki - Korekta lakieru",
      },
    ],
  },
};

export default function RecenzjePage() {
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
        name: "Recenzje",
        item: "https://www.2kdetailing.opole.pl/recenzje",
      },
    ],
  };

  return (
    <main className={classes.recenzje}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className={classes.hero}>
        <h1>Opinie klientów 2K Auto Detailing Opole</h1>
        <p className={classes.lead}>
          Sprawdź autentyczne recenzje kierowców z Opola i województwa
          opolskiego, którzy powierzyli nam swoje samochody – od korekty lakieru
          i aplikacji powłok ceramicznych, przez folię PPF i przyciemnianie
          szyb, aż po kompleksowy detailing wnętrza.
        </p>
        <div className={classes.actions}>
          <AnimatedButton
            href="https://share.google/yLOmKNkh9sSli75e4"
            target="_blank"
            rel="noopener noreferrer"
            className={classes.primaryBtn}
          >
            Zobacz wszystkie opinie w Google →
          </AnimatedButton>
          <Link href="/oferta" className={classes.secondaryBtn}>
            Poznaj ofertę
          </Link>
          <Link href="/kontakt" className={classes.secondaryBtn}>
            Umów wizytę
          </Link>
        </div>
      </section>

      <section className={classes.opinionsSection}>
        <h2>Wybrane recenzje naszych klientów</h2>
        <div className={classes.grid}>
          {ALL_OPINIONS.slice(0, 6).map((opinion, idx) => (
            <article key={`${opinion.name}-${idx}`} className={classes.card}>
              <div
                className={classes.starsWrapper}
                aria-label={`Ocena ${opinion.stars} na 5`}
              >
                {Array.from({ length: opinion.stars }).map((_, i) => (
                  <FaStar key={i} className={classes.starIcon} aria-hidden="true" />
                ))}
              </div>
              <p className={classes.content}>&bdquo;{opinion.content}&rdquo;</p>
              <footer className={classes.footer}>
                <span className={classes.name}>{opinion.name}</span>
                <span className={classes.service}>{opinion.service}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className={classes.widgetSection}>
        <h2>Bieżące opinie bezpośrednio z Wizytówki Google</h2>
        <ElfsightLazyWrapper />
      </section>
    </main>
  );
}
