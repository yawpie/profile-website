import { FiFilm } from "react-icons/fi";

type AnimePosterProps = { src: string | null; className: string };

export default function AnimePoster({ src, className }: AnimePosterProps) {
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-surface-muted ${className}`}>
      <div className="absolute inset-0 grid place-items-center text-muted">
        <FiFilm className="h-auto w-1/4 min-w-3 max-w-8" strokeWidth={1.25} />
      </div>
      {src && (
        <img
          src={src}
          alt=""
          width={192}
          height={272}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
          className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
        />
      )}
    </div>
  );
}
