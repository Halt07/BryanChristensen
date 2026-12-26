// Loads the Markdown files in src/content. Each file's name is its web address:
// books/shadows-of-the-stage.md is shown at /books/shadows-of-the-stage
import { Marked } from 'marked';
import { asset } from './site';
import reviewData from './content/reviews.json';

interface Entry {
  slug: string; title: string; image: string; imageAlt: string; body: string;
  /** Which part of the picture to keep when it's cropped: top, center, bottom, or a height like 20%. */
  crop: string;
}
export interface Book extends Omit<Entry, 'image'> {
  /** Left out until there's a cover. */
  image?: string;
  order: number; type: string; released: string; formats?: string; upcoming?: string; languages?: string; buy?: string;
  /** One of the fonts in titleFonts.ts, to match the title on the cover. */
  titleFont?: string;
  /** Who the book is for, shown under its title in lists. */
  audience?: string;
  series?: string; newRelease: boolean;
}
export interface Character extends Entry { order: number; age: string; nationality: string }
export interface Post extends Entry { date: string; author: string }
export interface Review { name: string; date: string; stars: number; image?: string; html: string }

/** Splits a file into its settings (the "key: value" lines between the --- lines) and its text. */
export function parse(file: string, source: string): { fields: Record<string, string>; body: string } {
  const match = source.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file} must start with settings between two --- lines`);
  const fields: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':');
    if (colon > 0) fields[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return { fields, body: match[2].trim() };
}

function load(files: Record<string, string>, defaultCrop = 'center', needImage = true) {
  return Object.entries(files).map(([file, source]) => {
    const { fields, body } = parse(file, source);
    const need = (key: string) => {
      if (!fields[key]) throw new Error(`${file} is missing "${key}:"`);
      return fields[key];
    };
    const entry: Entry = {
      slug: file.split('/').pop()!.replace('.md', ''),
      title: need('title'), image: needImage ? need('image') : fields.image, imageAlt: fields.imageAlt ?? fields.title, body,
      crop: fields.crop ?? defaultCrop,
    };
    return { entry, fields, need };
  });
}

export const books: Book[] = load(import.meta.glob<string>('./content/books/*.md', { query: '?raw', import: 'default', eager: true }), 'center', false)
  .map(({ entry, fields, need }) => ({
    ...entry, order: Number(need('order')), type: need('type'), released: need('released'), formats: fields.formats,
    upcoming: fields.upcoming, languages: fields.languages, audience: fields.audience, titleFont: fields.titleFont, buy: fields.buy, series: fields.series, newRelease: fields.newRelease === 'yes',
  }))
  .sort((a, b) => a.order - b.order);

export const characters: Character[] = load(import.meta.glob<string>('./content/characters/*.md', { query: '?raw', import: 'default', eager: true }), 'top') // keeps heads in the picture
  .map(({ entry, need }) => ({
    ...entry, order: Number(need('order')), age: need('age'), nationality: need('nationality'),
  }))
  .sort((a, b) => a.order - b.order);

export const posts: Post[] = load(import.meta.glob<string>('./content/posts/*.md', { query: '?raw', import: 'default', eager: true }))
  .map(({ entry, need }) => ({ ...entry, date: need('date'), author: need('author') }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title)); // newest first

export const reviews: Review[] = reviewData;

const marked = new Marked({
  walkTokens(token) {
    if (token.type === 'image' && token.href.startsWith('/')) token.href = asset(token.href);
  },
});
export const toHtml = (markdown: string) => marked.parse(markdown, { async: false });

/** The text without Markdown marks, cut at a word, for previews and search results. */
export function excerpt(markdown: string, length = 160): string {
  const text = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#+ .*$/gm, '').replace(/\\([^\w\s])/g, '$1').replace(/[*_]/g, '').replace(/\s+/g, ' ').trim();
  return text.length <= length ? text : `${text.slice(0, length).replace(/\s+\S*$/, '')}…`;
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const minutesToRead = (markdown: string) => Math.max(1, Math.round(markdown.split(/\s+/).length / 250));
