import { Home, Layers, Package, Info, HelpCircle, Palette, Mail } from 'lucide-react';
import { GlowingShadow } from './ui/glowing-shadow';

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'collections', label: 'Collections', icon: Layers },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'about', label: 'About', icon: Info },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
  { id: 'consultation', label: 'Consultation', icon: Palette },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Navigation({ activeSection, onNavigate }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 drop-shadow-lg" style={{ fontFamily: 'Volkhov, serif' }}>
              Source Jaya
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="neu-button"
                >
                  <Icon size={18} />
                  <span style={{ fontFamily: 'Tinos, serif' }}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="md:hidden">
            <select
              value={activeSection}
              onChange={(e) => onNavigate(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white text-gray-700 border-none focus:ring-2 focus:ring-gray-900 shadow-sm"
              style={{ fontFamily: 'Tinos, serif' }}
            >
              {navItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
}
