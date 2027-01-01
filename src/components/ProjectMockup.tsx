export function ProjectImage({
  src,
  alt,
  aspect = 'aspect-[16/11]',
  className = '',
}: {
  src: string;
  alt: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-[#EFECE6] dark:bg-[#1A1A18] ${aspect} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
      />
    </div>
  );
}
