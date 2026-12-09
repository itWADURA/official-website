export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Optional: id of a LIVE_PROJECTS entry */
  projectId?: string;
}

/**
 * Add REAL client quotes here. The Testimonials section stays hidden until
 * this list has at least one entry, so nothing placeholder ever shows.
 */
export const TESTIMONIALS: Testimonial[] = [];
