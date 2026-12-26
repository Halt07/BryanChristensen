import { Link } from 'react-router';
import { titleFontStyle } from '../titleFonts';
import { Cover } from './Cover';

export interface Card { to: string; title: string; image?: string; imageAlt: string; crop?: string; audience?: string; titleFont?: string }

/** A titled page of pictures: square, or whole book covers with `covers`. */
export function CardGrid({ title, intro, cards, covers }: { title: string; intro?: string; cards: Card[]; covers?: boolean }) {
  return (
    <section className="wide list-page">
      <h1>{title}</h1>
      {intro && <p className="intro">{intro}</p>}
      <div className={covers ? 'cards covers' : 'cards'}>
        {cards.map((card) => (
          <Link key={card.to} to={card.to} className="card" style={titleFontStyle(card.titleFont)}>
            <Cover image={card.image} alt={card.imageAlt} crop={card.crop} title={card.title} lazy />
            <span>{card.title}{card.audience && <small>{card.audience}</small>}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
