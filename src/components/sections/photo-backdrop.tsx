import Image from 'next/image';

type PhotoBackdropProps = {
  src: string;
  priority?: boolean;
  position?: string;
};

/**
 * Decorative full-bleed photo with an ink overlay for hero sections.
 * Parent section must be `relative overflow-hidden`; content should sit in a `relative z-10` wrapper.
 * Photos are AI-generated illustrations and never depict specific listings.
 */
export function PhotoBackdrop({ src, priority = false, position = 'center' }: PhotoBackdropProps) {
  return (
    <>
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        quality={75}
        priority={priority}
        aria-hidden
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/80 to-ink-950/65"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950/80 to-transparent"
        aria-hidden
      />
    </>
  );
}
