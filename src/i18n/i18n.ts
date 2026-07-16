import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enHome from "./locales/en/home.json";
import frHome from "./locales/fr/home.json";
import arHome from "./locales/ar/home.json";


i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: ["en", "fr", "ar"],
    fallbackLng: "en",
    defaultNS: "home",
    ns: ["home"],
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },
    resources: {
      en: {
        home: enHome,
      },
      fr: {
        home: frHome,
      },
      ar: {
        home: arHome,
      },
    },
  });

export default i18n;
