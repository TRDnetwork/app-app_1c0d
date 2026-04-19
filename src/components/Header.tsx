// PERF: Split from monolithic index.html
// PERF: Add memoization to prevent re-renders
// MOBILE: Added mobile menu toggle and bottom navigation for touch devices
import { memo, useState } from 'react';
import { Link } from 'react-router-dom';

const Header = memo(() => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 backdrop-blur-md bg-surface/70 border-b border-[#2d2d3a]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link 
            to="/" 
            className="text-2xl font-bold text-accent"
            aria-label="Designfolio home"
          >
            Designfolio
          </Link>
          <nav className="hidden md:flex space-x-8">
            {['Projects', 'Prints', 'Contact'].map(item => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-text hover:text-accent_alt transition-colors duration-300 font-medium"
              >
                {item}
              </a>
            ))}
          </nav>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-surface/90 border-t border-[#2d2d3a]">
            <div className="max-w-6xl mx-auto px-6 py-4 space-y-4">
              {['Projects', 'Prints', 'Contact'].map(item => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="block text-text hover:text-accent_alt transition-colors duration-300 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
      {/* Bottom navigation for mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/90 border-t border-[#2d2d3a] z-40">
        <div className="flex">
          {['Projects', 'Prints', 'Contact'].map(item => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="flex-1 py-3 text-center text-text text-sm hover:text-accent_alt transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
});

Header.displayName = 'Header';
export default Header;