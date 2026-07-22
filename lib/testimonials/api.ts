import { testimonails } from "./data";
import type { Testimonials } from "./types";

export async function getTestimonial(): Promise<Testimonials> {
  "use cache";
  return testimonails;
}
