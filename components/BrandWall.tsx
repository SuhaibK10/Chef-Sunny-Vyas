import { BRANDS } from "@/lib/site";

/** Logo tiles for brands Sunnyy has worked with. Logos keep their own colours on a plain tile. */
export default function BrandWall({ label = "Brands Sunnyy has worked with" }: { label?: string }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label={label}>
      {BRANDS.map((b) => (
        <li
          key={b.name}
          className={`grid h-24 place-items-center rounded border-[1.5px] border-ink px-5 py-4 sm:h-28 ${b.dark ? "bg-ink" : "bg-paper-3"}`}
        >
          {b.logo ? (
            <img src={b.logo} alt={b.name} loading="lazy" className="max-h-14 w-auto max-w-full object-contain sm:max-h-[72px]" />
          ) : (
            <span className="text-center font-display text-xl leading-tight font-extrabold text-ink sm:text-2xl">{b.name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
