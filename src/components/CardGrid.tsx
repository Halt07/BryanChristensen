import { ReactNode } from 'react';
import { Link } from 'react-router';
import { titleFontStyle } from '../titleFonts';
import { Cover } from './Cover';

export interface Card {
  to: string; title: string; image?: string; imageAlt: string; crop?: string; audience?: string; titleFont?: string;
  /** Shown under the title, such as "Book 2". */
  note?: string;
}

/** A titled page of pictures: square, or whole book covers with `covers`. */
export function CardGrid({ title, intro, cards, covers, displayTitle, titleFont, children }: {
  title: string; intro?: string; cards: Card[]; covers?: boolean;
  /** Styles the title like the one on a book's page, in `titleFont` if there is one. */
  displayTitle?: boolean; titleFont?: string;
  /** Shown between the introduction and the pictures. */
  children?: ReactNode;
}) {
  return (
    <section className="wide list-page">
      <h1 className={displayTitle ? 'display gold' : undefined} style={titleFontStyle(titleFont)}>{title}</h1>
      {intro && <p className="intro">{intro}</p>}
      {children}
      <div className={covers ? 'cards covers' : 'cards'}>
        {cards.map((card) => (
          <Link key={card.to} to={card.to} className="card" style={titleFontStyle(card.titleFont)}>
            <Cover image={card.image} alt={card.imageAlt} crop={card.crop} title={card.title} lazy />
            <span>{card.title}{card.note && <small>{card.note}</small>}{card.audience && <small>{card.audience}</small>}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
