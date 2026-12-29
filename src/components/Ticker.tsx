import { f } from "@/lib/u";

type Item = { img: string; w: number; h: number } | { text: string; serif?: boolean };

// A purple band that runs in a loop on its own, whatever the scroll.
export function Ticker({ items, gap = 28, light = false }: { items: Item[]; gap?: number; light?: boolean }) {
  const row = (copy: number) => (
    <div className="flex shrink-0 items-center" style={{ gap: f(gap), paddingRight: f(gap) }} aria-hidden={copy > 0}>
      {(items.length >= 12 ? items : [...items, ...items]).map((it, i) =>
        "img" in it ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={`/img/${it.img}`} alt="" style={{ width: f(it.w), height: f(it.h) }} />
        ) : (
          <span
            key={i}
            className={`whitespace-nowrap ${light ? "text-violet" : "text-lilac"} ${it.serif ? "f-season" : "font-medium"}`}
            style={it.serif ? { fontSize: f(60), lineHeight: f(51), letterSpacing: f(-0.6) } : { fontSize: f(60), lineHeight: f(60), letterSpacing: f(-3) }}
          >
            {it.text}
          </span>
        ),
      )}
    </div>
  );
  return (
    <div className={`overflow-hidden ${light ? "bg-lilac-soft" : "bg-plum"}`} style={{ height: f(116) }}>
      <div className="marquee flex h-full w-max items-center">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
