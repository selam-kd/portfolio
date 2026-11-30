import Image from "next/image";

export function ProjectThumb({
  image,
  alt = "",
  className = "",
}: {
  image?: string;
  alt?: string;
  className?: string;
}) {
  return (
    <div className={`glass relative overflow-hidden rounded-[1.75rem] ${className}`}>
      {image ? (
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 768px) 45vw, 90vw"
          className="object-cover"
        />
      ) : (
        <>
          <div className="absolute -left-10 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 right-0 h-48 w-64 rounded-full bg-white/5 blur-3xl" />
          <div className="relative flex h-full flex-col gap-3 p-5">
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-full bg-white/25" />
              <span className="h-3 w-24 rounded-full bg-white/20" />
              <span className="ml-auto h-7 w-16 rounded-full border border-white/15 bg-white/10" />
            </div>
            <div className="mt-2 h-4 w-2/3 rounded-full bg-white/30" />
            <div className="h-4 w-1/2 rounded-full bg-white/15" />
            <div className="mt-auto grid grid-cols-3 gap-2">
              <span className="h-16 rounded-2xl bg-white/15" />
              <span className="h-16 rounded-2xl border border-white/10 bg-white/5" />
              <span className="h-16 rounded-2xl border border-white/10 bg-white/5" />
            </div>
          </div>
        </>
      )}
    </div>
  );
}