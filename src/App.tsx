import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';

const Work = lazy(() => import('./pages/Work'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-[60vh] w-full bg-[#FAF9F6] dark:bg-[#0F0F0E]"
    />
  );
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <Suspense fallback={<PageFallback />}>
          <div key={pathname} className="t-page-enter w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/work/:slug" element={<CaseStudy />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Suspense>
      </Layout>
    </MotionConfig>
  );
}
