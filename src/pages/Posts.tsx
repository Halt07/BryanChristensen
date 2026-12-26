import { Link, useParams } from 'react-router';
import { excerpt, formatDate, minutesToRead, Post, posts } from '../content';
import { Prose } from '../components/Prose';
import { today } from '../schedule';
import { asset } from '../site';
import { NotFound } from './Simple';

const Byline = ({ post }: { post: Post }) => (
  <p className="byline">{post.author} · {formatDate(post.date)} · {minutesToRead(post.body)} min read
    {import.meta.env.DEV && post.date > today() && <strong> · Hidden until this date</strong>}
  </p>
);

export const PostList = () => (
  <section className="narrow post-list">
    <h1 className="display gold">All Posts</h1>
    {posts.map((post) => (
      <Link key={post.slug} to={`/posts/${post.slug}`} className="post-row">
        <img src={asset(post.image)} alt="" loading="lazy" />
        <div>
          <Byline post={post} />
          <h2>{post.title}</h2>
          <p>{excerpt(post.body)}</p>
        </div>
      </Link>
    ))}
  </section>
);

export function PostPage() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  return (
    <div className="narrow">
      <Link to="/posts" className="back">All Posts</Link>
      <article className="post">
        <Byline post={post} />
        <h1 className="display">{post.title}</h1>
        <Prose body={post.body} />
      </article>
      <h2 className="recent-title">Recent Posts</h2>
      <PostCards posts={posts.filter((p) => p !== post).slice(0, 3)} />
    </div>
  );
}

export const PostCards = ({ posts: shown, withText }: { posts: Post[]; withText?: boolean }) => (
  <div className="post-cards">
    {shown.map((post) => (
      <Link key={post.slug} to={`/posts/${post.slug}`}>
        <img src={asset(post.image)} alt="" loading="lazy" />
        {withText && <p className="byline">{post.author}</p>}
        <h3>{post.title}</h3>
        {withText && <p>{excerpt(post.body, 120)}</p>}
      </Link>
    ))}
  </div>
);
