import { Prose } from '../components/Prose';
import about from '../content/about.md?raw';
import { asset, SITE } from '../site';

export const About = () => (
  <>
    <section className="panel about-top">
      <h1 className="display gold">About the Author</h1>
      <div className="about-photos">
        <img src={asset('/images/site/desk.webp')} alt="Writing desk" />
        <img src={asset('/images/site/author.webp')} alt="Bryan Christensen, the author" />
      </div>
    </section>
    <section className="wrap about-text">
      <h2 className="display plain gold">About Bryan</h2>
      <Prose body={about} />
    </section>
    <section className="panel follow">
      <h2 className="display plain gold">Follow Bryan</h2>
      <div>
        <a href={SITE.goodreads}><img src={asset('/images/site/goodreads.png')} alt="" width="40" height="40" />On Goodreads</a>
        <a href={SITE.amazon}><span className="badge" aria-hidden="true">a</span>On Amazon</a>
      </div>
    </section>
  </>
);
