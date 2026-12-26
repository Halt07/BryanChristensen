import { useEffect, useState } from 'react';
import { Review, reviews } from '../content';
import { asset } from '../site';
import './Reviews.css';

const ROTATE_EVERY = 6000; // milliseconds
const PREVIEW_LENGTH = 100;

/** The start of a review. Its italics are dropped if the cut would leave them open. */
function preview(html: string) {
  const cut = html.slice(0, PREVIEW_LENGTH).trim().replace(/<[^>]*$/, '');
  const count = (tag: RegExp) => (cut.match(tag) ?? []).length;
  return `${count(/<\w+>/g) === count(/<\/\w+>/g) ? cut : cut.replace(/<[^>]+>/g, '')}...`;
}

/** Stars that pop in one by one, with a sparkle on the last one earned. */
function Stars({ rating }: { rating: number }) {
  return (
    <div className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const type = rating >= i ? 'full' : rating >= i - 0.25 ? 'three' : rating >= i - 0.5 ? 'half' : rating >= i - 0.75 ? 'quarter' : 'empty';
        const last = i === Math.ceil(rating - 0.2);
        return (
          <div key={i} className={`star ${type}${last ? ' sparkle' : ''}`}>
            <svg viewBox="0 0 24 24">
              <path
                fill={{ full: 'gold', three: 'url(#threeQuarterGradient)', half: 'url(#halfGradient)', quarter: 'url(#quarterGradient)', empty: '#ccc' }[type]}
                d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.787 1.401 8.168L12 18.897l-7.335 3.869 1.401-8.168L.132 9.211l8.2-1.193z"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}

function Slide({ review, active, open, onToggle }: { review: Review; active: boolean; open: boolean; onToggle: () => void }) {
  return (
    <figure className={active ? 'slide active' : 'slide'}>
      <blockquote className="bubble">
        <div className="text" dangerouslySetInnerHTML={{ __html: open ? review.html : preview(review.html) }} />
        <button type="button" className="read-more" aria-expanded={open} onClick={onToggle}>{open ? 'Show less' : 'Read more'}</button>
        <div className="review-meta">
          {/* The key starts the star animation again each time the slide is shown */}
          <Stars key={String(active)} rating={review.stars} />
          <div className="review-date">{review.date}</div>
        </div>
      </blockquote>
      <figcaption className="user">
        {review.image
          ? <img src={asset(review.image)} alt="" />
          : <span className="initial" aria-hidden="true">{review.name[0]}</span>}
        <div className="name">{review.name}</div>
      </figcaption>
    </figure>
  );
}

/** The reader reviews from reviews.json, changing every few seconds unless someone is reading or using them. */
export function Reviews() {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const move = (step: number) => {
    setCurrent((index) => (index + step + reviews.length) % reviews.length);
    setOpen(false);
  };

  useEffect(() => {
    if (open || hovered || focused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => move(1), ROTATE_EVERY);
    return () => clearInterval(timer);
  }, [current, open, hovered, focused]);

  return (
    <section className="wrap reviews" aria-label="Reader reviews">
      <h2>What Readers Have to Say</h2>
      <svg width="0" height="0" aria-hidden="true">
        <linearGradient id="halfGradient">
          <stop offset="50%" stopColor="gold" />
          <stop offset="50%" stopColor="#ccc" />
        </linearGradient>
        <linearGradient id="quarterGradient">
          <stop offset="35%" stopColor="gold" />
          <stop offset="35%" stopColor="#ccc" />
        </linearGradient>
        <linearGradient id="threeQuarterGradient">
          <stop offset="65%" stopColor="gold" />
          <stop offset="65%" stopColor="#ccc" />
        </linearGradient>
      </svg>
      <div
        className="carousel"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
      >
        <button type="button" className="arrow left" aria-label="Previous review" onClick={() => move(-1)}>❮</button>
        {reviews.map((review, i) => (
          <Slide key={review.name} review={review} active={i === current} open={open && i === current} onToggle={() => setOpen(!open)} />
        ))}
        <button type="button" className="arrow right" aria-label="Next review" onClick={() => move(1)}>❯</button>
      </div>
    </section>
  );
}
