import type { Testimonial } from "@/lib/testimonials/types";

export default function TestimonialCard({
  firstName,
  lastName,
  userName,
  content,
  avatarUrl,
}: Testimonial) {
  return (
    <figure>
      <figcaption>
        {firstName} {lastName} {userName} {avatarUrl}
      </figcaption>
      <blockquote>{content}</blockquote>
    </figure>
  );
}
