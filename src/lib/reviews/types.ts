export interface Review {
  author: string;
  /** 1 a 5 */
  rating: number;
  text: string;
  /** ISO 8601 */
  date: string;
  source: "google" | "manual" | "dev";
  avatarUrl?: string;
}
