// Catches mistakes in the content files before the site is published. Run with: yarn test
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { books, characters, excerpt, parse, posts, reviews } from './content';
import { pageInfo, pages } from './pageInfo';
import { MENU } from './site';
import { TITLE_FONTS } from './titleFonts';

const entries = [...books, ...characters, ...posts];
const missing = (path: string) => !existsSync(`public${path}`);

describe('content', () => {
  it('has pictures that exist', () => {
    const used = [
      ...entries.flatMap((e) => e.image ?? []),
      ...reviews.flatMap((r) => r.image ?? []),
      ...entries.flatMap((e) => [...e.body.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)/g)].map((m) => m[1])),
    ];
    expect(used.filter(missing)).toEqual([]);
  });
  it('has text for every page', () => {
    expect(entries.filter((e) => !e.body).map((e) => e.slug)).toEqual([]);
  });
  it('gives every book and character a number for its order', () => {
    expect([...books, ...characters].filter((e) => !Number.isFinite(e.order)).map((e) => e.slug)).toEqual([]);
  });
  it('only uses title fonts the site has', () => {
    expect(books.flatMap((b) => b.titleFont ?? []).filter((font) => !TITLE_FONTS.includes(font))).toEqual([]);
  });
  it('writes post dates as YYYY-MM-DD', () => {
    expect(posts.filter((p) => !/^\d{4}-\d\d-\d\d$/.test(p.date)).map((p) => p.slug)).toEqual([]);
  });
  it('has no links left to the old Wix site', () => {
    expect(entries.filter((e) => /wix/i.test(e.body + (e.image ?? ''))).map((e) => e.slug)).toEqual([]);
  });
});

describe('pages', () => {
  it('each have their own address', () => {
    expect(new Set(pages.map((p) => p.path)).size).toBe(pages.length);
  });
  it('include everything in the menu', () => {
    expect(MENU.filter((m) => pageInfo(m.to).path !== m.to)).toEqual([]);
  });
});

describe('helpers', () => {
  it('split settings from text, keeping colons in values', () => {
    expect(parse('x.md', '---\ntitle: One: Two\n---\n\nText')).toEqual({ fields: { title: 'One: Two' }, body: 'Text' });
  });
  it('make plain previews', () => {
    expect(excerpt('## Heading\n\nSome *slanted* [link](/a) \\* text')).toBe('Some slanted link text');
  });
});
