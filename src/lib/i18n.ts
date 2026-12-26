/** The languages of the site. Each one is the first part of the address. */
export const locales = ["en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** The value of the `lang` attribute, also used to format dates. */
export const languageTags: Record<Locale, string> = {
  en: "en",
  pt: "pt-PT",
};

/** Each language in its own words, so that its speakers recognise it. */
export const languageNames: Record<Locale, string> = {
  en: "English",
  pt: "Português",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** A text in every language. Leaving one out is a type error. */
export type Text = Record<Locale, string>;

/** The same data with every `Text` replaced by the text in one language. */
export type Localized<T> = T extends Text
  ? string
  : T extends readonly (infer Item)[]
    ? Localized<Item>[]
    : T extends object
      ? { [Key in keyof T]: Localized<T[Key]> }
      : T;

function isText(value: object): value is Text {
  return locales.every(
    (locale) => typeof (value as Partial<Text>)[locale] === "string",
  );
}

function localizeValue(value: unknown, locale: Locale): unknown {
  if (typeof value !== "object" || value === null) return value;
  if (Array.isArray(value)) {
    return value.map((item) => localizeValue(item, locale));
  }
  if (isText(value)) return value[locale];

  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [
      key,
      localizeValue(item, locale),
    ]),
  );
}

/** Reads content or interface text in one language. */
export function localize<T>(value: T, locale: Locale) {
  return localizeValue(value, locale) as Localized<T>;
}

/** Adds the language to an address: `/about` becomes `/pt/about`. */
export function addLocale(path: string, locale: Locale) {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Removes the language from an address: `/pt/about` becomes `/about`. */
export function removeLocale(path: string) {
  const [, first, ...rest] = path.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : path;
}

/** Reads the language of an address, for code that gets no parameters. */
export function getPathLocale(path: string): Locale {
  const first = path.split("/")[1] ?? "";
  return isLocale(first) ? first : defaultLocale;
}

/** Picks a language from the browser's `Accept-Language` header. */
export function getPreferredLocale(acceptLanguage: string | null): Locale {
  const preferred = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [tag, quality] = entry.trim().split(";q=");
      return {
        language: tag.split("-")[0].toLowerCase(),
        quality: quality === undefined ? 1 : Number(quality),
      };
    })
    .filter(({ quality }) => quality > 0)
    .toSorted((a, b) => b.quality - a.quality)
    .map(({ language }) => language)
    .find(isLocale);

  return preferred ?? defaultLocale;
}
