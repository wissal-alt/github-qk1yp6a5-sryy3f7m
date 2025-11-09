import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export default function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <div className="fixed top-24 right-4 sm:right-6 lg:right-8 z-40">
      <button
        onClick={onToggle}
        className="neu-button !p-3 !rounded-full !w-12 !h-12 !min-w-[3rem] flex items-center justify-center"
        aria-label="Toggle theme"
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDark ? (
          <Sun size={20} className="text-amber-400" />
        ) : (
          <Moon size={20} className="text-gray-700" />
        )}
      </button>
    </div>
  );
}
