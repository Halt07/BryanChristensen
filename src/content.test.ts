// Catches mistakes in the content files before the site is published. Run with: yarn test
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { WIDGETS } from './components/Prose';
import { books, characters, excerpt, parse, posts, reviews, series, seriesFiles, splitWidgets } from './content';
import { pageInfo, pages } from './pageInfo';
import { isScheduled } from './schedule';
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
  it('uses widgets that exist, with files that exist', () => {
    const used = entries.flatMap((e) => splitWidgets(e.body)).filter((part) => typeof part !== 'string');
    expect(used.filter((w) => !WIDGETS[w.name]).map((w) => w.name)).toEqual([]);
    expect(used.flatMap((w) => Object.values(w.props)).filter((v) => v.startsWith('/') && missing(v))).toEqual([]);
    // A mistyped widget line would show up as plain text
    expect(entries.filter((e) => splitWidgets(e.body).some((p) => typeof p === 'string' && p.includes('{{'))).map((e) => e.slug)).toEqual([]);
  });
  it('has text for every page', () => {
    expect(entries.filter((e) => !e.body).map((e) => e.slug)).toEqual([]);
  });
  it('gives every book and character a number for its order', () => {
    expect([...books, ...characters].filter((e) => !Number.isFinite(e.order)).map((e) => e.slug)).toEqual([]);
  });
  it('gives every book in a series its own whole number', () => {
    const wrong = series.filter(({ books: list }) => list.some((b) => !Number.isInteger(b.bookNumber))
      || new Set(list.map((b) => b.bookNumber)).size !== list.length);
    expect(wrong.map((s) => s.title)).toEqual([]);
    // A number without a series is probably a missing or mistyped "series:" line
    expect(books.filter((b) => b.bookNumber !== undefined && !b.series).map((b) => b.slug)).toEqual([]);
  });
  it('names each series description after a series', () => {
    expect(Object.keys(seriesFiles).filter((slug) => !series.some((s) => s.slug === slug))).toEqual([]);
  });
  it('only uses title fonts the site has', () => {
    expect([...books, ...series].flatMap((b) => b.titleFont ?? []).filter((font) => !TITLE_FONTS.includes(font))).toEqual([]);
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
  it('split widgets from text', () => {
    const text = 'Before\n\n{{audio src="/a.mp3" title="A Song"}}\n\nAfter';
    expect(splitWidgets(text)).toEqual(['Before\n\n', { name: 'audio', props: { src: '/a.mp3', title: 'A Song' } }, '\n\nAfter']);
    expect(excerpt(text)).toBe('Before After');
  });
  it('hide posts until their date', () => {
    const post = '---\ntitle: Soon\ndate: 2027-03-01\n---\n\nText';
    expect(isScheduled(post, '2027-02-28')).toBe(true);
    expect(isScheduled(post, '2027-03-01')).toBe(false);
  });
  it('make plain previews', () => {
    expect(excerpt('## Heading\n\nSome *slanted* [link](/a) \\* text')).toBe('Some slanted link text');
  });
});
