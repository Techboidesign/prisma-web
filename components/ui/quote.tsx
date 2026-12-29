import { cx } from "@/lib/cx";
import { fill, Marquee } from "./marquee";

export type Testimonial = { text: string; name: string; role: string; company?: string; photo: string };

export function Photo({
  file,
  className = "person__photo",
  size = 36,
}: {
  file: string;
  className?: string;
  size?: number;
}) {
  return <img className={className} src={`/img/${file}.webp`} alt="" width={size} height={size} loading="lazy" />;
}

export function Person({ name, role, company, photo }: Omit<Testimonial, "text">) {
  return (
    <div className="person">
      <Photo file={photo} />
      <div>
        <p className="person__name">{name}</p>
        <p className="person__role">
          {role}
          {company && (
            <>
              {" "}
              <span aria-hidden="true">|</span> <span className="person__company">{company}</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

/** A testimonial. Short ones get a narrow card and long ones a wide card, so all cards end up about as high. */
export function Quote({ text, ...person }: Testimonial) {
  return (
    <figure className={cx("quote", text.length < 115 ? "quote--narrow" : text.length > 185 && "quote--wide")}>
      <blockquote className="quote__text">{text}</blockquote>
      <figcaption>
        <Person {...person} />
      </figcaption>
    </figure>
  );
}

/** Two rows of testimonials that move in opposite directions. */
export function QuoteWall({ quotes }: { quotes: Testimonial[] }) {
  const half = Math.ceil(quotes.length / 2);
  const cards = (list: Testimonial[], atLeast: number) =>
    fill(list, atLeast).map((quote, i) => <Quote {...quote} key={i} />);
  return (
    <div className="quote-wall">
      <Marquee items={cards(quotes.slice(0, half), 9)} speed={2.2} label="What developers say" />
      <Marquee items={cards(quotes.slice(half), 8)} speed={1.9} reverse label="More from developers" />
    </div>
  );
}
