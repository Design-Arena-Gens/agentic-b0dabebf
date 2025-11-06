export function QuoteBlock({ quote, author }: { quote: string; author: string }) {
  return (
    <figure className="relative overflow-hidden rounded-3xl bg-ink px-8 py-10 text-white shadow-xl">
      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-sage/40 blur-3xl" />
      <blockquote className="relative text-lg leading-8">
        “{quote}”
      </blockquote>
      <figcaption className="relative mt-6 text-sm uppercase tracking-[0.3em] text-sky">
        {author}
      </figcaption>
    </figure>
  );
}
