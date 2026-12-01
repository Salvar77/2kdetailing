"use client";
import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import classes from "./ElfsightLazyWrapper.module.scss";
import { useCookiebotConsent } from "./useCookiebotConsent";

const ElfsightWidget = dynamic(() => import("./ElfsightWidget"), {
  ssr: false,
  loading: () => null,
});

export default function ElfsightLazyWrapper() {
  const [visible, setVisible] = useState(false);
  const wrapperRef = useRef(null);
  const { hasConsent, openCookieSettings } = useCookiebotConsent("marketing");

  useEffect(() => {
    if (!wrapperRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className={classes.wrapper}>
      {visible && hasConsent ? (
        <ElfsightWidget />
      ) : (
        <div className={classes.placeholder}>
          <h3 className={classes.placeholderTitle}>
            Opinie naszych klientów w Google
          </h3>
          <p className={classes.placeholderText}>
            {hasConsent
              ? "Przewiń tutaj, aby wczytać opinie naszych klientów."
              : "Aby wczytać zewnętrzny widget opinii Google, zaakceptuj marketingowe pliki cookie."}
          </p>
          {!hasConsent && (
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
                Zobacz opinie w Google →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
