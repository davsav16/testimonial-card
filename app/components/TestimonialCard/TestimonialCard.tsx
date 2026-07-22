import type { Testimonial } from "@/lib/testimonials/types";
import Image from "next/image";
import ExpandableText from "@/app/components/ExpandableText/ExpandableText";
import { truncate } from "@/lib/utils/truncate";

// Sized to the current seed content (174 chars): today's testimonials render
// in full, anything longer than this gets a "Read more" toggle.
const CONTENT_MAX_LENGTH = 174;

export default function TestimonialCard({
  firstName,
  lastName,
  userName,
  content,
  avatarUrl,
}: Testimonial) {
  const fullName = `${firstName} ${lastName}`;
  const { text: displayName, isTruncated: nameTruncated } = truncate({
    value: fullName,
    maxLength: 22,
  });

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
            {displayName}
            {nameTruncated ? "…" : ""}
          </span>
          <span className="font-normal text-sm text-neutral-600">
            {userName}
          </span>
        </div>
      </figcaption>
      <ExpandableText
        text={content}
        maxLength={CONTENT_MAX_LENGTH}
        expandable
        className="font-normal text-base text-neutral-600"
      />
    </figure>
  );
}
