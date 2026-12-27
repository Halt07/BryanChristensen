import { useParams } from 'react-router';
import { Card, CardGrid } from '../components/CardGrid';
import { Prose } from '../components/Prose';
import { Book, books, characters, series, standalone } from '../content';
import text from '../content/text.json';
import { NotFound } from './Simple';

const bookCard = (b: Book): Card => ({ to: `/books/${b.slug}`, title: b.title, image: b.image, imageAlt: '', crop: b.crop, audience: b.audience, titleFont: b.titleFont });

export const NewReleases = () => (
  <CardGrid
    title="New and Upcoming Releases"
    intro={text.newReleases}
    cards={books.filter((b) => b.newRelease).map(bookCard)}
    covers
  />
);

export const BookList = () => (
  <CardGrid title="My Books" intro={text.books} cards={books.map(bookCard)} covers />
);

export const CharacterList = () => (
  <CardGrid
    title="Meet The Characters"
    intro={text.characters}
    cards={characters.map((c) => ({ to: `/characters/${c.slug}`, title: c.title, image: c.image, imageAlt: '', crop: c.crop }))}
  />
);

export const Collections = () => (
  <CardGrid
    title="Collections"
    cards={[
      { to: '/new-releases', title: 'New Releases', image: '/images/site/new-releases.webp', imageAlt: '' },
      { to: '/characters', title: 'Meet The Characters', image: '/images/site/characters.webp', imageAlt: '', crop: 'top' },
      { to: '/books', title: 'My Books', image: books.find((b) => b.series === 'The Con-Speare-acy')!.image, imageAlt: '' },
    ]}
  />
);

const bookCount = (count: number) => (count === 1 ? '1 book' : `${count} books`);

export const SeriesList = () => (
  <CardGrid
    title="Series"
    intro={text.series}
    cards={[
      ...series.map((s) => ({ ...bookCard(s.books[0]), to: `/series/${s.slug}`, title: s.title, titleFont: s.titleFont, audience: undefined, note: bookCount(s.books.length) })),
      ...(standalone.length
        ? [{ to: '/series/standalone', title: 'Standalone Books', image: standalone[0].image, imageAlt: '', note: bookCount(standalone.length) }]
        : []),
    ]}
    covers
  />
);

export const StandaloneList = () => (
  <CardGrid title="Standalone Books" intro={text.standalone} cards={standalone.map(bookCard)} covers />
);

export function SeriesPage() {
  const { slug } = useParams();
  const found = series.find((s) => s.slug === slug);
  if (!found) return <NotFound />;
  return (
    <CardGrid
      title={found.title}
      displayTitle
      titleFont={found.titleFont}
      cards={found.books.map((b) => ({ ...bookCard(b), note: `Book ${b.bookNumber}` }))}
      covers
    >
      <div className="series-text"><Prose body={found.body} /></div>
    </CardGrid>
  );
}
