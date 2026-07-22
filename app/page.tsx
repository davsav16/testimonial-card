import TestimonialCard from "./components/TestimonialCard/TestimonialCard";
import { getTestimonial } from "@/lib/testimonials/api";

export default async function Home() {
  const { testimonials } = await getTestimonial();

  return (
    <main className="flex flex-col gap-6">
      {testimonials.map((testimonial) => (
        <TestimonialCard key={testimonial.id} {...testimonial} />
      ))}
    </main>
  );
}
