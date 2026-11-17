import type { AppLocale } from "../preferences/types";
import type { AppUiStrings } from "./types";
import { enAppUiStrings } from "./locales/en";
import { frAppUiStrings } from "./locales/fr";
import { ruAppUiStrings } from "./locales/ru";
import { zhAppUiStrings } from "./locales/zh";

export type { AppUiStrings } from "./types";

export const APP_UI_STRINGS: Record<AppLocale, AppUiStrings> = {
  en: enAppUiStrings,
  zh: zhAppUiStrings,
  fr: frAppUiStrings,
  ru: ruAppUiStrings,
};

export function getAppUiStrings(locale: AppLocale = "en"): AppUiStrings {
  return APP_UI_STRINGS[locale] ?? APP_UI_STRINGS.en;
}
