import { Link, useParams } from 'react-router';
import { SplitPage } from '../components/SplitPage';
import { books, characters, seriesPath } from '../content';
import { asset } from '../site';
import { NotFound } from './Simple';

/** Finds the entry for this address, and links to the ones before and after it. */
function useEntry<T extends { slug: string; title: string }>(entries: T[], folder: string) {
  const { slug } = useParams();
  const index = entries.findIndex((e) => e.slug === slug);
  const link = (e?: T) => e && { to: `/${folder}/${e.slug}`, title: e.title };
  return index < 0 ? null : { entry: entries[index], previous: link(entries[index - 1]), next: link(entries[index + 1]) };
}

export function BookPage() {
  const found = useEntry(books, 'books');
  if (!found) return <NotFound />;
  const { entry: book, ...links } = found;
  return (
    <SplitPage
      {...book}
      {...links}
      facts={[
        ...(book.series ? [{ label: 'Series', value: <Link to={seriesPath(book.series)}>{book.series}, Book {book.bookNumber}</Link> }] : []),
        { label: 'Project Type', value: book.type },
        { label: 'Release Date', value: book.released },
        ...(book.formats ? [{ label: 'Available Formats', value: book.formats }] : []),
        ...(book.upcoming ? [{ label: 'Upcoming Formats', value: book.upcoming }] : []),
        ...(book.languages ? [{ label: 'Available Languages', value: book.languages }] : []),
      ]}
      // Amazon's official badge. Its rules: don't recolor, crop or change it, and only link it to Amazon
      action={book.buy && (
        <a href={book.buy} className="amazon-badge">
          <img src={asset('/images/site/available-at-amazon.png')} alt="Available at Amazon" width="1200" height="575" />
        </a>
      )}
      note={book.buy && 'Amazon’s trademark is used under license from Amazon.com, Inc. or its affiliates.'}
    />
  );
}

export function CharacterPage() {
  const found = useEntry(characters, 'characters');
  if (!found) return <NotFound />;
  const { entry: character, ...links } = found;
  return (
    <SplitPage
      {...character}
      {...links}
      facts={[{ label: 'Age', value: character.age }, { label: 'Nationality', value: character.nationality }]}
    />
  );
}
