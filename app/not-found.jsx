import Link from "next/link";
import AnimatedButton from "../components/More/AnimatedButton";
import classes from "./not-found.module.scss";

export const metadata = {
  title: "Strona nie została znaleziona (404)",
  description:
    "Szukana strona nie istnieje w serwisie 2K Auto Detailing Opole. Wróć na stronę główną lub sprawdź ofertę usług.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className={classes.notFound}>
      <div className={classes.card}>
        <span className={classes.code}>404</span>
        <h1>Nie znaleziono strony</h1>
        <p className={classes.text}>
          Adres, którego szukasz, nie istnieje lub został przeniesiony.
          Skorzystaj z poniższych skrótów, aby przejść do oferty 2K Auto
          Detailing Opole.
        </p>
        <div className={classes.actions}>
          <AnimatedButton href="/" className={classes.primaryBtn}>
            Strona główna
          </AnimatedButton>
          <Link href="/oferta" className={classes.secondaryBtn}>
            Zobacz ofertę
          </Link>
          <Link href="/cennik" className={classes.secondaryBtn}>
            Cennik
          </Link>
          <Link href="/kontakt" className={classes.secondaryBtn}>
            Kontakt
          </Link>
        </div>
      </div>
    </main>
  );
}
