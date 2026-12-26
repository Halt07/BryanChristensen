// Every page's address, title and description, for browser tabs, search engines and shared links.
// The build makes one HTML file for each.
import { books, characters, excerpt, posts, series, standalone } from './content';
import { SITE } from './site';

export interface PageInfo { path: string; title: string; description: string; image?: string }

const page = (path: string, title: string, description: string, image?: string): PageInfo => ({
  path, title: `${title} | ${SITE.name}`, description, image,
});

export const pages: PageInfo[] = [
  { path: '/', title: `${SITE.name}, Author`, description: SITE.description },
  page('/new-releases', 'New Releases', `The newest books by ${SITE.name}.`),
  page('/collections', 'Collections', `Books and characters by ${SITE.name}.`),
  page('/books', 'Books', `All the books by ${SITE.name}.`),
  page('/series', 'Series', `Every series by ${SITE.name}, in reading order.`),
  ...series.map((s) => page(`/series/${s.slug}`, s.title, excerpt(s.body), s.books[0].image)),
  ...(standalone.length ? [page('/series/standalone', 'Standalone Books', `Standalone books by ${SITE.name}.`)] : []),
  page('/characters', 'Characters', `Meet the characters in ${SITE.name}'s books.`),
  page('/posts', 'All Posts', `News and articles from ${SITE.name}.`),
  page('/about', 'About', `About the author ${SITE.name}.`),
  page('/privacy', 'Privacy Policy', 'Privacy policy.'),
  ...books.map((b) => page(`/books/${b.slug}`, b.title, excerpt(b.body), b.image)),
  ...characters.map((c) => page(`/characters/${c.slug}`, c.title, excerpt(c.body), c.image)),
  ...posts.map((p) => page(`/posts/${p.slug}`, p.title, excerpt(p.body), p.image)),
];

export const NOT_FOUND = page('/404', 'Page not found', 'This page could not be found.');

export const pageInfo = (path: string): PageInfo =>
  pages.find((p) => p.path === (path.replace(/\/+$/, '') || '/')) ?? NOT_FOUND;
