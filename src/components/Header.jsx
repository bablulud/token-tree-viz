import React, { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "https://levelingupdata.com/", label: "Home" },
    { path: "https://levelingupdata.com/blog", label: "Blog" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          <a
            href="https://levelingupdata.com/"
            className="flex items-center gap-2 sm:gap-3 hover:opacity-80 active:opacity-70 px-2 sm:px-3 py-2 -ml-2 sm:-ml-3 rounded-md transition-opacity min-w-0 flex-shrink"
            aria-label="Leveling Up Data home"
          >
            <img
              src="https://levelingupdata.com/assets/levelingupdata.png"
              alt="Leveling Up Data"
              className="h-7 w-7 sm:h-9 sm:w-9 md:h-11 md:w-11 flex-shrink-0"
              onError={(e) => {
                e.target.style.display = 'none';
                if (e.target.nextElementSibling) {
                  e.target.nextElementSibling.style.display = 'block';
                }
              }}
            />
            <span className="text-sm sm:text-base md:text-lg font-semibold text-[#F23535] whitespace-nowrap">
              <span className="hidden md:inline">LEVELING UP DATA</span>
              <span className="md:hidden">LUD</span>
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
            <nav className="hidden md:flex items-center gap-4 lg:gap-6">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className="text-sm font-medium transition-colors hover:text-[#F23535] text-gray-900 px-2 py-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="https://cal.levelingupdata.com/team/levelingup/book-a-call"
              className="hidden md:inline-flex h-10 lg:h-11 min-w-[10rem] lg:min-w-[11rem] items-center justify-center px-4 lg:px-6 text-sm lg:text-base font-semibold bg-[#F23535] hover:bg-[#d32f2f] text-white rounded-md transition-colors"
            >
              Become a Client
            </a>

            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-100 active:bg-gray-200 transition-colors touch-manipulation"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden border-t bg-white animate-in slide-in-from-top-2">
            <div className="px-3 py-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className="block px-4 py-3 rounded-md text-base font-medium hover:bg-gray-100 active:bg-gray-200 text-gray-900 transition-colors touch-manipulation"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://cal.levelingupdata.com/team/levelingup/book-a-call"
                className="block mt-2 h-12 w-full flex items-center justify-center bg-[#F23535] hover:bg-[#d32f2f] active:bg-[#b82727] text-white rounded-md text-base font-semibold transition-colors touch-manipulation"
                onClick={() => setMobileMenuOpen(false)}
              >
                Become a Client
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

