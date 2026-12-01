"use client";
import React from "react";
import classes from "./GoogleMap.module.scss";
import { useCookiebotConsent } from "./useCookiebotConsent";

const GoogleMap = () => {
  const { hasConsent, openCookieSettings } = useCookiebotConsent("marketing");

  return (
    <div className={classes.mapWrapper}>
      {hasConsent ? (
        <iframe
          title="Mapa lokalizacji 2K Auto Detailing Opole - Korekta lakieru - Powłoka ceramiczna - Folia PPF"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2529.133232823986!2d17.901420176839167!3d50.66178677212437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4710538ccef70871%3A0xf1d770ae358f19fe!2s2K%20Auto%20Detailing%20Opole%20-%20Korekta%20lakieru%20-%20Pow%C5%82oka%20ceramiczna!5e0!3m2!1spl!2spl!4v1772466759582!5m2!1spl!2spl"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      ) : (
        <div className={classes.consentPlaceholder}>
          <p className={classes.placeholderTitle}>
            Mapa dojazdu — 2K Auto Detailing Opole
          </p>
          <p className={classes.placeholderAddress}>
            ul. Prószkowska 43, 45-758 Opole
          </p>
          <p className={classes.placeholderText}>
            Aby wyświetlić interaktywną mapę Google, zaakceptuj marketingowe
            pliki cookie.
          </p>
          <div className={classes.placeholderActions}>
            <button
              type="button"
              className={classes.consentButton}
              onClick={openCookieSettings}
            >
              Zmień ustawienia cookies
            </button>
            <a
              href="https://share.google/yLOmKNkh9sSli75e4"
              target="_blank"
              rel="noopener noreferrer"
              className={classes.externalLink}
            >
              Otwórz w Google Maps →
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleMap;
