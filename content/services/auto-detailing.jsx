import React from "react";
import Image from "next/image";
import classes from "../../app/oferta/[slug]/page.module.scss";
import Link from "next/link";

export const meta = {
  title: "Kompleksowy Auto Detailing Opole",
  seoTitle: "Auto Detailing Opole – Pakiet Kompleksowy",
  description:
    "Kompleksowy pakiet auto detailingu w Opolu – pełna metamorfoza samochodu od A do Z: wieloetapowa korekta lakieru, ceramika lub PPF oraz detailing wnętrza.",
  hero: "/images/auto-detailing-lexus-is-studio-2k-opole.webp",
  heroAltText:
    "Pełen proces auto detailingu w studiu 2K Auto Detailing Opole – czarny Lexus IS",
  lead: "Absolutny powrót do stanu salonowego. Od wieloetapowej reanimacji lakieru i folii PPF, aż po maksymalnie drobiazgowe, dogłębne czyszczenie wnętrza.",
  slug: "auto-detailing",
  faq: [
    {
      question: "Jak długo trwa auto detailing?",
      answer:
        "Czas trwania zależy od zakresu usług i stanu pojazdu. Kompleksowy auto detailing (korekta lakieru + powłoka ceramiczna + detailing wnętrza) to zazwyczaj 2-4 dni robocze. Dokładny harmonogram ustalamy indywidualnie po inspekcji.",
    },
    {
      question: "Czy auto detailing jest tylko dla nowych samochodów?",
      answer:
        "Absolutnie nie! Auto detailing to doskonałe rozwiązanie zarówno dla nowych aut (ochrona lakieru od razu po zakupie), jak i dla samochodów używanych (przywrócenie blasku, usunięcie rys, odświeżenie wnętrza). To także świetna inwestycja przed sprzedażą.",
    },
    {
      question: "Czym różni się auto detailing od mycia samochodu?",
      answer:
        "Mycie samochodu to usługa powierzchniowa – usuwa brud z zewnątrz. Auto detailing to wieloetapowy proces, który obejmuje dogłębne czyszczenie, dekontaminację, korektę lakieru i jego długotrwałe zabezpieczenie. To nie to samo, co wizyta w myjni.",
    },
  ],
};

export default function AutoDetailingPage() {
  return (
    <>
      <section className={classes.contentSection}>
        <div className={classes.circleContainer1}></div>
        <div className={classes.circleContainer2}></div>
        <div className={classes.circleContainer3}></div>
        <div className={classes.circleContainer4}></div>

        <div className={classes.contentSection__text}>
          <h2>
            Kompleksowy auto detailing w Opolu – pełna metamorfoza Twojego pojazdu
          </h2>
          <p>
            <Link href="/blog/auto-detailing-opole">Auto detailing</Link> to dla
            nas coś więcej niż zwykłe czyszczenie. To zaawansowany proces
            renowacji i zabezpieczenia, który przywraca samochodom ich pierwotny
            blask, a często sprawia, że wyglądają lepiej niż w dniu odbioru z
            salonu. W 2K Auto Detailing Opole podchodzimy do każdego auta z
            zegarmistrzowską precyzją, dbając o każdy centymetr kwadratowy
            karoserii i wnętrza.
          </p>

          <h2 className={classes.subtitle}>
            Profesjonalna pielęgnacja premium – od A do Z
          </h2>

          <p className={classes.description}>
            Nasza oferta kompleksowego detailingu to połączenie
            najnowocześniejszych technologii z wieloletnim doświadczeniem. Nie
            stosujemy rozwiązań szablonowych – każda realizacja zaczyna się od
            wnikliwej analizy stanu lakieru i materiałów wykończeniowych, aby
            dobrać optymalne metody pracy.
          </p>

          <h3>Etapy profesjonalnego detailingu w naszym wykonaniu:</h3>
          <ul>
            <li>
              <strong>Dekontaminacja i dogłębne oczyszczanie:</strong>{" "}
              Eliminujemy trudne zabrudzenia, takie jak osady metaliczne, smoła
              czy soki z drzew, które trwale wiążą się z lakierem. To fundament
              bezpiecznej pracy nad estetyką auta.
            </li>
            <li>
              <strong>Perfekcyjna korekta powłoki lakierniczej:</strong> Usuwamy
              zarysowania, zmatowienia i niedoskonałości, wydobywając z lakieru
              niesamowitą głębię i ziarno koloru. Stosujemy maszyny polerskie
              Rupes dla uzyskania idealnego wykończenia.
            </li>
            <li>
              <strong>Zaawansowane systemy ochronne:</strong> Zabezpieczamy
              efekty naszej pracy, aplikując{" "}
              <Link href="/blog/powloka-ceramiczna-opole">
                powłoki ceramiczne i elastomerowe
              </Link>{" "}
              (Cleantle, Aqua) lub folie ochronne PPF, które tworzą trwałą
              barierę przed czynnikami atmosferycznymi.
            </li>
            <li>
              <strong>Renowacja i detailing kabiny:</strong>{" "}
              <Link href="/blog/detailing-wnetrza-opole">Wnętrze auta</Link>{" "}
              poddajemy pełnej regeneracji – od prania ekstrakcyjnego, przez
              czyszczenie parowe, aż po impregnację skór i tworzyw sztucznych.
            </li>
            <li>
              <strong>Ochrona felg i detali:</strong> Nie zapominamy o kołach i
              elementach ozdobnych. Felgi zabezpieczamy powłoką odporną na pył z
              klocków hamulcowych, a oponom nadajemy fabryczny wygląd dzięki
              dedykowanym dressingom.
            </li>
          </ul>
        </div>

        <div className={classes.contentSection__image}>
          <Image
            src="/images/auto-detailing-mercedes-klasa-s-w222-opole-tyl.webp"
            alt="Profesjonalny auto detailing w 2K Auto Detailing Opole – Mercedes Klasa S W222"
            width={600}
            height={400}
            layout="responsive"
            objectFit="cover"
          />
        </div>
      </section>

      <section
        className={`${classes.contentSection} ${classes["contentSection--reverse"]}`}
      >
        <div className={classes.contentSection__text}>
          <h2>Dlaczego warto powierzyć nam swój samochód?</h2>
          <p>
            W 2K Auto Detailing łączymy rzemieślniczą pasję z profesjonalizmem.
            Wiemy, jak ważny jest dla Ciebie Twój samochód, dlatego traktujemy
            go z takim samym szacunkiem, z jakim traktujemy własne maszyny.
            Nasza filozofia opiera się na jakości, nie na ilości.
          </p>
          <ul>
            <li>
              <strong>Ekspercka wiedza i doświadczenie:</strong> Ponad dekada
              pracy w branży detailingowej pozwoliła nam wypracować techniki,
              które gwarantują bezpieczeństwo delikatnych elementów auta przy
              jednoczesnym osiągnięciu spektakularnych efektów.
            </li>
            <li>
              <strong>Wyłącznie certyfikowana chemia:</strong> Korzystamy z
              produktów liderów rynku: Koch-Chemie, Rupes, Cleantle, Aqua 9H,
              Colourlock. To pewność, że materiały w Twoim aucie nie zostaną
              uszkodzone przez tanią i agresywną chemię.
            </li>
            <li>
              <strong>Personalizacja każdej usługi:</strong> Zawsze słuchamy
              Twoich potrzeb. Niezależnie czy przygotowujesz auto do sprzedaży,
              czy chcesz cieszyć się nieskazitelnym blaskiem na co dzień –
              przygotujemy plan działania szyty na miarę.
            </li>
            <li>
              <strong>Pełna przejrzystość:</strong> Dokumentujemy etapy naszych
              prac i chętnie dzielimy się wiedzą, jak dbać o auto po wyjeździe z
              naszego studia. U nas wiesz, za co płacisz.
            </li>
          </ul>

          <blockquote className={classes.blockquote}>
            <p>
              &bdquo;Bardzo dobry auto detailing w Opolu. W 2K Auto Detailing
              wykonywałem detailing wnętrza oraz mycie detailingowe i jestem
              bardzo zadowolony. Samochód został dokładnie wyczyszczony, a
              lakier odzyskał połysk. Widać doświadczenie i dbałość o szczegóły.
              Polecam każdemu, kto chce zadbać o auto profesjonalnie.&rdquo;
            </p>
            <footer>
              <cite>Łukasz Kuś</cite>
            </footer>
          </blockquote>

          <h3>Auto detailing – inwestycja w wartość Twojego auta</h3>
          <div>
            <p className={classes.contentSection__textP}>
              Samochód z zadbanym, skorygowanym i zabezpieczonym lakierem oraz
              czystym, odświeżonym wnętrzem{" "}
              <strong>osiąga wyższą cenę przy odsprzedaży</strong>. To nie koszt
              – to inwestycja, która się zwraca. Dodatkowo każdego dnia
              czerpiesz radość z jazdy autem, które wygląda jak nowe.
            </p>
          </div>
        </div>

        <div className={classes.contentSection__image}>
          <Image
            src="/images/auto-detailing-audi-a4-b8-avant-opole-tyl.webp"
            alt="Zespół 2K Auto Detailing podczas kompleksowej pielęgnacji samochodu w Opolu – Audi A4 Avant"
            width={600}
            height={400}
            layout="responsive"
            objectFit="cover"
          />
        </div>
      </section>

      <section className={classes.callToActionSection}>
        <h2>Zobacz nasze realizacje</h2>
        <p>
          Przekonaj się o jakości naszych usług, przeglądając galerię zdjęć z
          projektów auto detailingu zrealizowanych w 2K Auto Detailing Opole.
        </p>
        <div className={classes.buttonWrapper}>
          <a href="/galeria" className={classes.buttonPrimary}>
            Galeria realizacji
          </a>
        </div>
      </section>

      <section className={classes.faqSection}>
        <h2>Najczęściej zadawane pytania o auto detailing</h2>
        <p className={classes.faqLeadText}>
          Masz pytania dotyczące kompleksowej pielęgnacji samochodu? Sprawdź
          odpowiedzi na najczęstsze wątpliwości.
        </p>
        <div className={classes.faqListWrapper}>
          <details className={classes.faqItem}>
            <summary className={classes.faqSummary}>
              Jak długo trwa auto detailing?
            </summary>
            <p className={classes.faqAnswer}>
              Czas trwania zależy od zakresu usług i stanu pojazdu. Kompleksowy
              auto detailing (korekta lakieru + powłoka ceramiczna + detailing
              wnętrza) to zazwyczaj <strong>2-4 dni robocze</strong>. Dokładny
              harmonogram ustalamy indywidualnie po inspekcji.
            </p>
          </details>

          <details className={classes.faqItem}>
            <summary className={classes.faqSummary}>
              Czy auto detailing jest tylko dla nowych samochodów?
            </summary>
            <p className={classes.faqAnswer}>
              Absolutnie nie! Auto detailing to doskonałe rozwiązanie zarówno
              dla nowych aut (ochrona lakieru od razu po zakupie), jak i dla
              samochodów używanych (przywrócenie blasku, usunięcie rys,
              odświeżenie wnętrza). To także świetna inwestycja przed sprzedażą.
            </p>
          </details>

          <details className={classes.faqItem}>
            <summary className={classes.faqSummary}>
              Czym różni się auto detailing od mycia samochodu?
            </summary>
            <p className={classes.faqAnswer}>
              Mycie samochodu to usługa powierzchniowa – usuwa bród z zewnątrz.
              <strong> Auto detailing</strong> to wieloetapowy proces, który
              obejmuje dogłębne czyszczenie, dekontaminację, korektę lakieru i
              jego długotrwałe zabezpieczenie. To nie to samo, co wizyta w
              myjni.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
