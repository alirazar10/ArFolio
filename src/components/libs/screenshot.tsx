import Image, { type ImageProps } from "next/image";

/** A product screenshot that opens at full size, since details get small on phones. */
export default function Screenshot({
  src,
  alt,
  className = "",
  ...props
}: ImageProps & { src: string }): React.ReactElement {
  return (
    <a href={src} className={`group relative block ${className}`}>
      <Image src={src} alt={alt} className="w-full" {...props} />
      <span className="absolute bottom-0 right-0 bg-night px-3 py-1 text-sm text-[#fdf3df] group-hover:underline">
        Full size
      </span>
    </a>
  );
}
