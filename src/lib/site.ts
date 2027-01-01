export const SITE_URL = "https://thecallofliberty.com";

/** Cloudflare Pages serves directory indexes at trailing-slash URLs. */
export const PAGE_PATHS = {
  home: "/",
  book: "/book/",
  educators: "/educators/",
  author: "/author/",
  buy: "/buy/",
} as const;

export function canonicalUrl(path: string): string {
  if (!path || path === "/") {
    return `${SITE_URL}/`;
  }

  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  const withTrailingSlash = withLeadingSlash.endsWith("/")
    ? withLeadingSlash
    : `${withLeadingSlash}/`;
  return `${SITE_URL}${withTrailingSlash}`;
}

export const BOOK_TITLE = "The Call of Liberty: George Washington's Epic Journey";

export const BOOK_AUTHOR = "Michael Stirm II";

export const BOOK_ISBN = "979-8994039601";

export const BOOK_PRICE_USD = "14.99";

export const BOOK_PAGE_COUNT = 31;

export const AMAZON_BOOK_URL =
  "https://www.amazon.com/Call-Liberty-George-Washingtons-Journey/dp/B0GBRFMQX7";

export const AMAZON_REVIEWS_URL =
  "https://www.amazon.com/product-reviews/B0GBRFMQX7";

export const KINDLE_ASIN = "B0GC9ZCS9W";

export const KINDLE_ISBN = "979-8994039625";

export const KINDLE_PRICE_USD = "4.99";

export const AMAZON_KINDLE_URL = "https://www.amazon.com/dp/B0GC9ZCS9W";

export const AMAZON_RATING_LABEL = "4.0 out of 5 stars on Amazon";

export const KINDLE_OFFER_NOTE = "Free with Kindle Unlimited, or $4.99";

export const SAMPLE_PDF_URL =
  "https://drive.google.com/file/d/1VjA1eDE4jJfgtxUQ0oKBF5Y-axCF82Q1/view?usp=drive_link";

export const EDUCATOR_GUIDE_PATH = "/the-call-of-liberty-educator-guide.pdf";

export const TRAILER_YOUTUBE_ID = "RNUJRn6WOf8";

export const HOME_TITLE = `${BOOK_TITLE} | Children's Book`;

export const HOME_DESCRIPTION =
  "An illustrated epic poem for ages 7–12, The Call of Liberty: George Washington's Epic Journey reimagines America's founding as a mythic adventure. Inspired by The Odyssey, The Iliad, and The Aeneid, it is written in lyrical verse made for reading aloud.";

export const SHORT_DESCRIPTION = HOME_DESCRIPTION;

export const OG_IMAGE_PATH = "/book-cover.jpeg";

export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;

/** Show unpublished reader quotes only after sources are confirmed. */
export const SHOW_READER_QUOTES = false;
