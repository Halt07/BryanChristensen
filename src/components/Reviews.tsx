import { useState } from 'react';
import { reviews } from '../content';
import { asset } from '../site';

const PREVIEW = 90;

export function Reviews() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const review = reviews[index];
  const plain = review.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const move = (step: number) => {
    setIndex((index + step + reviews.length) % reviews.length);
    setOpen(false);
  };

  return (
    <section className="wrap reviews" aria-label="Reader reviews">
      <h2>What Readers Have to Say</h2>
      <div className="review-row">
        <button type="button" className="arrow" aria-label="Previous review" onClick={() => move(-1)}>❮</button>
        <figure aria-live="polite">
          <blockquote>
            {open
              ? <div dangerouslySetInnerHTML={{ __html: review.html }} />
              : <p>{plain.slice(0, PREVIEW).replace(/\s+\S*$/, '')}…</p>}
            <button type="button" className="read-more" onClick={() => setOpen(!open)}>{open ? 'Read less' : 'Read more'}</button>
            <div className="review-meta">
              <span className="stars" role="img" aria-label={`${review.stars} out of 5 stars`}>
                <span style={{ width: `${(review.stars / 5) * 100}%` }}>★★★★★</span>★★★★★
              </span>
              <span>{review.date}</span>
            </div>
          </blockquote>
          <figcaption>
            {review.image
              ? <img src={asset(review.image)} alt="" />
              : <span className="avatar" aria-hidden="true">{review.name[0]}</span>}
            {review.name}
          </figcaption>
        </figure>
        <button type="button" className="arrow" aria-label="Next review" onClick={() => move(1)}>❯</button>
      </div>
    </section>
  );
}
