import React, { lazy, Suspense } from 'react';
import MainLayout from './components/layouts/MainLayout';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = lazy(() => import('./components/sections/Hero'));
const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Contact = lazy(() => import('./components/sections/Contact'));

function App() {
  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="scroll-smooth"
        >
          <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </Suspense>
        </motion.main>
      </AnimatePresence>
    </MainLayout>
  );
}

export default App;

