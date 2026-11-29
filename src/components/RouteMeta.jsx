import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://broskidetailing.de";

const DEFAULT_META = {
  title: "Broski Detailing — Wuppertal",
  description:
    "Mobile Fahrzeugaufbereitung in Wuppertal & Umgebung — Innenraum, Außenreinigung, Lackpolitur & Keramikversiegelung. Wir kommen zu dir.",
};

const ROUTE_META = {
  "/": DEFAULT_META,
  "/gewerbekunden": {
    title: "Broski Detailing — Gewerbekunden",
    description:
      "Fahrzeugaufbereitung für Firmen, Autohäuser und Flotten in Wuppertal & Umgebung — mobil, zuverlässig, mit B2B-Konditionen.",
  },
  "/kontakt": {
    title: "Broski Detailing — Kontakt",
    description:
      "Kontakt zu Broski Detailing in Wuppertal — per Telefon, WhatsApp, E-Mail oder direkt über das Kontaktformular.",
  },
  "/faq": {
    title: "Broski Detailing — Häufige Fragen",
    description:
      "Antworten auf häufige Fragen zu mobiler Fahrzeugaufbereitung, Preisen, Keramikversiegelung und Ablauf bei Broski Detailing.",
  },
  "/impressum": {
    title: "Broski Detailing — Impressum",
    description: "Impressum von Broski Detailing, Wuppertal.",
  },
  "/datenschutz": {
    title: "Broski Detailing — Datenschutz",
    description: "Datenschutzerklärung von Broski Detailing, Wuppertal.",
  },
};

const NOT_FOUND_META = {
  title: "Broski Detailing — Seite nicht gefunden",
  description: DEFAULT_META.description,
  noindex: true,
};

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    const [, key, name] = selector.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/);
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// The static tags in index.html only describe the home page — without this,
// every route of the SPA would advertise "/" as its canonical URL and Google
// would fold /faq, /kontakt etc. into the home page as duplicates.
export default function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const meta = ROUTE_META[path] ?? NOT_FOUND_META;
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;

    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="robots"]', "content", meta.noindex ? "noindex, follow" : "index, follow");
  }, [pathname]);

  return null;
}
