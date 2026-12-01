"use client";
import { useState, useEffect, useCallback } from "react";

function readConsent(category) {
  if (typeof window === "undefined") return false;
  const cb = window.Cookiebot;
  if (!cb || !cb.consent) return false;
  return Boolean(cb.consent[category]);
}

export function useCookiebotConsent(category = "marketing") {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      setHasConsent(readConsent(category));
    };

    syncConsent();

    const events = [
      "CookiebotOnLoad",
      "CookiebotOnAccept",
      "CookiebotOnDecline",
      "CookiebotOnConsentReady",
    ];

    events.forEach((evt) => window.addEventListener(evt, syncConsent));
    return () => {
      events.forEach((evt) => window.removeEventListener(evt, syncConsent));
    };
  }, [category]);

  const openCookieSettings = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.Cookiebot?.renew) {
      window.Cookiebot.renew();
    } else if (window.Cookiebot?.show) {
      window.Cookiebot.show();
    }
  }, []);

  return { hasConsent, openCookieSettings };
}
