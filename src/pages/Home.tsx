import { Link } from 'react-router';
import { FeaturedQuote } from '../components/FeaturedQuote';
import { Reviews } from '../components/Reviews';
import { books, posts } from '../content';
import text from '../content/text.json';
import { asset } from '../site';
import { PostCards } from './Posts';

// The oldest book in each series, so new readers start at the beginning
const seriesStarts = [...new Set(books.flatMap((b) => b.series ?? []))].map((name) => ({
  name, slug: books.filter((b) => b.series === name).at(-1)!.slug,
})).reverse();

export const Home = () => (
  <>
    <section className="wrap hero">
      <div>
        <h1 className="display gold">Journey into Imagination</h1>
        <p>{text.homeIntro}</p>
        <Link to="/new-releases" className="button">Check Books</Link>
      </div>
      <img src={asset('/images/site/scroll.webp')} alt="Old scroll" />
    </section>

    <section className="wrap ruled">
      <img className="banner" src={asset('/images/site/writing.webp')} alt="Man writing in a book" />
    </section>

    <section className="wrap">
      <h2 className="section-title gold">Latest Posts</h2>
      <div className="ruled"><PostCards posts={posts.slice(0, 3)} withText /></div>
    </section>

    <section className="wrap world">
      <h2 className="display gold">Bryan’s Literary World</h2>
      <div className="world-intro">
        <div>
          <p className="lead">Discover &amp; Delve</p>
          <p>{text.homeWorld}</p>
        </div>
        <FeaturedQuote {...text.featuredQuote} />
      </div>
      <dl>
        <div>
          <dt>Series</dt>
          <dd>{seriesStarts.map((s) => <Link key={s.name} to={`/books/${s.slug}`}>{s.name}</Link>)}</dd>
        </div>
        <div><dt>Themes</dt><dd>Adventure, Mystery, Looming Disaster</dd></div>
        <div><dt>Characters</dt><dd><Link to="/characters">Meet Julie &amp; Will</Link></dd></div>
      </dl>
      <Link to="/collections" className="button">Discover More</Link>
    </section>

    <Reviews />
  </>
);
