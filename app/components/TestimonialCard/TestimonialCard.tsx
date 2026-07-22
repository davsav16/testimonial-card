import type { Testimonial } from "@/lib/testimonials/types";
import Image from "next/image";

export default function TestimonialCard({
  firstName,
  lastName,
  userName,
  content,
  avatarUrl,
}: Testimonial) {
  return (
    <figure className="p-6 w-[340px] rounded-lg shadow-sm bg-white flex flex-col gap-4">
      <figcaption className="flex items-center gap-4 self-stretch">
        <Image
          src={avatarUrl}
          width={48}
          height={48}
          alt="Picture of the author"
        />
        <div className="flex flex-col gap-px grow">
          <span className="font-semibold text-lg text-justify text-neutral-900">
            {firstName} {lastName}
          </span>
          <span className="font-normal text-sm text-neutral-600">
            {userName}
          </span>
        </div>
      </figcaption>
      <blockquote className="font-normal text-base text-neutral-600">
        {content}
      </blockquote>
    </figure>
  );
}
