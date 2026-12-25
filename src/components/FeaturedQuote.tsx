/** One short endorsement that stands out from the page. */
export const FeaturedQuote = ({ text, name, role }: { text: string; name: string; role: string }) => (
  <figure className="featured-quote">
    <blockquote>{text}</blockquote>
    <figcaption><strong>{name}</strong>{role}</figcaption>
  </figure>
);
