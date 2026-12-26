import { Card, CardGrid } from '../components/CardGrid';
import { Book, books, characters } from '../content';
import text from '../content/text.json';

const bookCard = (b: Book): Card => ({ to: `/books/${b.slug}`, title: b.title, image: b.image, imageAlt: '', crop: b.crop, audience: b.audience, titleFont: b.titleFont });

export const NewReleases = () => (
  <CardGrid
    title="New Releases"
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
