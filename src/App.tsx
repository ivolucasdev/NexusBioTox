import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/sections';
import { ScrollToTop } from './components/ui';
import { ErrorBoundary } from './shared';

const Home = lazy(() => import('./pages/Home').then((m: any) => ({ default: m.Home || m.default })));
const AboutUs = lazy(() => import('./pages/AboutUs').then((m: any) => ({ default: m.AboutUs || m.default })));
const Model = lazy(() => import('./pages/Model').then((m: any) => ({ default: m.Model || m.default })));
const Blog = lazy(() => import('./pages/Blog').then((m: any) => ({ default: m.Blog || m.default })));
const Contact = lazy(() => import('./pages/Contact').then((m: any) => ({ default: m.Contact || m.default })));
const ServicesPage = lazy(() => import('./pages/Services').then((m: any) => ({ default: m.Services || m.default })));
const ColorPalette = lazy(() => import('./components/ColorPalette').then((m: any) => ({ default: m.ColorPalette || m.default })));

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-white">
          <Header />
          <ErrorBoundary>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sobre" element={<AboutUs />} />
                <Route path="/modelo" element={<Model />} />
                <Route path="/servicos" element={<ServicesPage />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/contatos" element={<Contact />} />
                <Route path="/cores" element={<ColorPalette />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
