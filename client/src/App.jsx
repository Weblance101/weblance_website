import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar, Footer, WhatsAppFloat, SparkleBackground } from './components';
import { Home, About, Services, ServiceDetail, Portfolio, Contact } from './pages';
import ScrollToTop from './components/ScrollToTop';

function AnimatedRoutes() {
  const location = useLocation();
  return <>
    <ScrollToTop /> <AnimatePresence
      mode="wait"><motion.main key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .22 }}>
        <Routes location={location}>
          <Route path="/" element={<Home />} /><Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceRoute />} />
          <Route path="/portfolio" element={<Portfolio />} /><Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.main></AnimatePresence>;
  </>
}
import { useParams } from 'react-router-dom';
function ServiceRoute() { const { slug } = useParams(); return <ServiceDetail slug={slug} />; }
export default function App() { return <><SparkleBackground /><Navbar /><AnimatedRoutes /><Footer /><WhatsAppFloat /></>; }
