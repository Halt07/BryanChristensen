import { ReactNode } from 'react';
import { Link } from 'react-router';
import { toHtml } from '../content';
import { titleFontStyle } from '../titleFonts';
import { Cover } from './Cover';

interface Neighbor { to: string; title: string }
interface SplitPageProps {
  title: string; image?: string; imageAlt: string; crop: string; body: string;
  facts: { label: string; value: ReactNode }[];
  /** Shown under the facts, such as a link to buy the book. */
  action?: ReactNode;
  /** Small print under the text. */
  note?: string;
  /** Used for the title in place of the site's own title font. */
  titleFont?: string;
  previous?: Neighbor; next?: Neighbor;
}

/** Text on the left and a tall picture on the right: the layout of every book and character page. */
export function SplitPage({ title, image, imageAlt, crop, body, facts, action, note, titleFont, previous, next }: SplitPageProps) {
  return (
    <>
      <article className="split" style={titleFontStyle(titleFont)}>
        <div className="split-text">
          <h1 className="display gold">{title}</h1>
          <dl className="facts">
            {facts.map((fact) => (
              <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
            ))}
          </dl>
          {action}
          <div className="prose" dangerouslySetInnerHTML={{ __html: toHtml(body) }} />
          {note && <p className="trademark">{note}</p>}
        </div>
        <Cover image={image} alt={imageAlt} crop={crop} title={title} />
      </article>
      <nav className="wide neighbors" aria-label="More">
        {previous ? <Link to={previous.to} title={previous.title}>‹ Previous</Link> : <span />}
        {next && <Link to={next.to} title={next.title}>Next ›</Link>}
      </nav>
    </>
  );
}
