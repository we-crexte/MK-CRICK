import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Navbar from '@/src/components/layout/Navbar';
import Footer from '@/src/components/layout/Footer';
import Home from '@/src/pages/Home';
import About from '@/src/pages/About';
import Programs from '@/src/pages/Programs';
import Gallery from '@/src/pages/Gallery';
import Coach from '@/src/pages/Coach';
import SuccessStories from '@/src/pages/SuccessStories';
import Blog from '@/src/pages/Blog';
import Contact from '@/src/pages/Contact';
import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/coach" element={<Coach />} />
        <Route path="/success-stories" element={<SuccessStories />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <PageRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
