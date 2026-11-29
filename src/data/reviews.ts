// REAL App Store reviews only, copied word for word with the reviewer's display name and date.
// The homepage reviews section is not rendered in production while this list is empty.
// Never write, paraphrase or invent reviews.
export interface Review {
  quote: string;
  name: string; // display name as shown on the App Store
  date: string; // YYYY-MM-DD
  rating: 1 | 2 | 3 | 4 | 5;
  source: string; // e.g. "App Store (US)"
}

export const reviews: Review[] = [];
