import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Layout } from './components/Layout';
import { pageInfo } from './pageInfo';
import { About } from './pages/About';
import { BookPage, CharacterPage } from './pages/Details';
import { Home } from './pages/Home';
import { BookList, CharacterList, Collections, NewReleases, SeriesList, SeriesPage, StandaloneList } from './pages/Lists';
import { PostList, PostPage } from './pages/Posts';
import { NotFound, Privacy } from './pages/Simple';
import { useSlideIn } from './useSlideIn';

export function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = pageInfo(pathname).title;
    window.scrollTo(0, 0);
  }, [pathname]);
  useSlideIn(pathname); // after the scroll above, so it knows what's on screen

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new-releases" element={<NewReleases />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/books" element={<BookList />} />
        <Route path="/books/:slug" element={<BookPage />} />
        <Route path="/series" element={<SeriesList />} />
        <Route path="/series/standalone" element={<StandaloneList />} />
        <Route path="/series/:slug" element={<SeriesPage />} />
        <Route path="/characters" element={<CharacterList />} />
        <Route path="/characters/:slug" element={<CharacterPage />} />
        <Route path="/posts" element={<PostList />} />
        <Route path="/posts/:slug" element={<PostPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
