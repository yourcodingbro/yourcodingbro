export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  stars: number;
  /** Set on quotes that are not from a paying client (e.g. a mentee). */
  kind?: "mentorship";
  /** Set by hand in each locale file: true when this locale shows a translation of the client's original words. */
  isTranslated: boolean;
};
