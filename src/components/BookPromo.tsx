import cover from "@/assets/inner-leadership-cover.jpg.asset.json";

export const PAPERBACK_URL = "https://www.amazon.com/dp/B0HP75X6K5";
export const KINDLE_URL = "https://www.amazon.com/dp/B0HNN4NZQM";

export const BookBuyButtons = () => (
  <div className="flex flex-wrap gap-3">
    <a href={PAPERBACK_URL} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center rounded-md bg-primary px-5 py-3 font-body text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
      Buy the Paperback ($4.99)
    </a>
    <a href={KINDLE_URL} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center rounded-md border-2 border-primary px-5 py-3 font-body text-sm font-semibold text-primary hover:bg-primary/10 transition-colors">
      Buy on Kindle ($2.99)
    </a>
  </div>
);

const BookPromo = () => (
  <section className="py-10">
    <div className="grid md:grid-cols-[220px_1fr] gap-8 items-center border border-border rounded-lg bg-accent/20 p-6 md:p-10">
      <img src={cover.url} alt="Inner Leadership A to Z book cover" className="w-[180px] md:w-full mx-auto rounded shadow-lg" />
      <div className="space-y-4">
        <span className="inline-block rounded-full bg-primary/15 px-3 py-1 font-body text-xs font-bold uppercase tracking-widest text-primary">
          Now in paperback
        </span>
        <h2 className="font-display text-2xl md:text-4xl font-semibold text-foreground leading-tight">
          Inner Leadership A to Z: 26 Principles to Lead Yourself Before You Lead Others
        </h2>
        <p className="font-body text-lg text-muted-foreground">
          Lead yourself before you lead others. 26 principles, one letter a day.
        </p>
        <BookBuyButtons />
      </div>
    </div>
  </section>
);

export default BookPromo;
