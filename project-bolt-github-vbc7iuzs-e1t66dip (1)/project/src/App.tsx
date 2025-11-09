import { useState } from 'react';
import Navigation from './components/Navigation';
import Home from './components/sections/Home';
import Collections from './components/sections/Collections';
import Products from './components/sections/Products';
import About from './components/sections/About';
import FAQ from './components/sections/FAQ';
import Consultation from './components/sections/Consultation';
import Contact from './components/sections/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home />;
      case 'collections':
        return <Collections />;
      case 'products':
        return <Products />;
      case 'about':
        return <About />;
      case 'faq':
        return <FAQ />;
      case 'consultation':
        return <Consultation />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-transparent">
      <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
      <div>
        {renderSection()}
      </div>
    </div>
  );
}

export default App;
