import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import ThemeToggle from './components/ThemeToggle';
import Home from './components/sections/Home';
import Collections from './components/sections/Collections';
import Products from './components/sections/Products';
import About from './components/sections/About';
import FAQ from './components/sections/FAQ';
import Consultation from './components/sections/Consultation';
import Contact from './components/sections/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  const handleNavigate = (section: string, category?: string) => {
    setActiveSection(section);
    if (category) {
      setSelectedCategory(category);
    } else if (section !== 'products') {
      setSelectedCategory('All');
    }

    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const sections = ['home', 'collections', 'products', 'about', 'faq', 'consultation', 'contact'];
    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-transparent">
      <Navigation activeSection={activeSection} onNavigate={(section) => handleNavigate(section)} />
      <ThemeToggle isDark={isDarkMode} onToggle={toggleTheme} />
      <div>
        <Home />
        <Collections onSelectCategory={(category) => handleNavigate('products', category)} />
        <Products initialCategory={selectedCategory} />
        <About />
        <FAQ />
        <Consultation />
        <Contact />
      </div>
    </div>
  );
}

export default App;
