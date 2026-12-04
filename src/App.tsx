import { useLayoutEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { StorePage } from './pages/StorePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PageSurface } from './components/layout/PageSurface';
import { CategoryPage } from './pages/CategoryPage';

export function App() {
  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = previous; };
  }, []);
  return <PageSurface>
    <a href="#main-content" className="skip-link" onClick={event => {
      event.preventDefault();
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }}>Skip to content</a>
    <Header />
    <Routes><Route path="/" element={<HomePage />} /><Route path="/stores/:slug" element={<StorePage />} /><Route path="/categories/:category" element={<CategoryPage />} /><Route path="*" element={<NotFoundPage />} /></Routes>
  </PageSurface>;
}
