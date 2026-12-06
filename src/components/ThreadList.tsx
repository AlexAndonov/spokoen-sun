// Редове, нанизани на една нишка (вълната от логото) с възел до всяко заглавие.
// Използва се в „Често проблемът е по-голям“ и „Как протича работата“.
// Всеки ред рисува парчето нишка до следващия възел, така че линията е непрекъсната;
// при поява на реда парчето се изтегля надолу (вж. .thread-row в index.css).
// Списъкът трябва да е пряко дете на контейнера на секцията, за да се появява ред по ред (lib/motion.ts).

type Item = { title: string; text: string }

export function ThreadList({ items, numbered = false, className = '' }: { items: Item[]; numbered?: boolean; className?: string }) {
  const List = numbered ? 'ol' : 'ul'
  const last = items.length - 1
  return (
    // --knot: височината на средата на първия ред от заглавието; там стоят възелът и началото на нишката.
    <List className={`max-w-5xl [--knot:0.9rem] md:[--knot:1.05rem] ${className}`}>
      {items.map((item, i) => (
        <li
          key={item.title}
          className="thread-row relative grid gap-1.5 pb-10 pl-12 last:pb-0 md:grid-cols-[23rem_minmax(0,1fr)] md:gap-8 md:pb-14 md:pl-16"
        >
          {i < last && (
            <svg
              aria-hidden="true"
              viewBox="0 0 32 100"
              preserveAspectRatio="none"
              className="thread absolute top-(--knot) left-0 h-full w-8 overflow-visible text-rose"
            >
              <path
                d={i % 2 ? 'M16 0C-2 28 34 72 16 100' : 'M16 0C34 28 -2 72 16 100'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}
          <span
            aria-hidden="true"
            className="absolute top-[calc(var(--knot)-7px)] left-[9px] size-3.5 rounded-full bg-sun ring-[3px] ring-bg"
          />
          <h3 className="text-h3 font-bold">
            {numbered && <span className="mr-2 font-normal text-rose tabular-nums">{i + 1}.</span>}
            {item.title}
          </h3>
          <p className="max-w-[30em] text-muted md:pt-1">{item.text}</p>
        </li>
      ))}
    </List>
  )
}
