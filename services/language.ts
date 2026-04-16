import { getLocales } from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import language from "../assets/json/translation.json";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: language.en },
    id: { translation: language.id },
  },
  lng: getLocales()?.[0]?.languageCode === "id" ? "id" : "en",
  interpolation: {
    escapeValue: false,
  },
});

export { i18n };
