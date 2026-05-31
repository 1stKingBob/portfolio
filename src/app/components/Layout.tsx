import { Link, Outlet, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Layout() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isHome) {
        const scrollPosition = window.scrollY;
        setScrolled(scrollPosition > window.innerHeight * 0.8);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const isWhiteNav = !isHome || !scrolled;

  return (
    <div className="min-h-screen flex flex-col">
      <nav className={`fixed top-0 left-0 right-0 z-50 shadow-md transition-all duration-300 ${isWhiteNav ? 'bg-white' : 'bg-blue-950'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex justify-between h-16 items-center">
            <a
              href="/#top"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`text-lg sm:text-xl font-semibold ${isWhiteNav ? 'text-blue-600' : 'text-white'}`}
            >
              Nevann Tanwar
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8 text-sm">
              <a
                href="/#about"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    const aboutSection = document.getElementById('about');
                    if (aboutSection) {
                      aboutSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
                className={`transition-colors ${isWhiteNav ? 'text-blue-600 hover:text-cyan-500' : 'text-white hover:text-cyan-400'}`}
              >
                About Me
              </a>
              <Link
                to="/education"
                className={`transition-colors ${isWhiteNav ? 'text-blue-600 hover:text-cyan-500' : 'text-white hover:text-cyan-400'}`}
              >
                Education
              </Link>
              <Link
                to="/projects"
                className={`transition-colors ${isWhiteNav ? 'text-blue-600 hover:text-cyan-500' : 'text-white hover:text-cyan-400'}`}
              >
                Projects
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden ${isWhiteNav ? 'text-blue-600' : 'text-white'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className={`md:hidden pb-4 ${isWhiteNav ? 'bg-white' : 'bg-blue-950'}`}>
              <div className="flex flex-col gap-4">
                <a
                  href="/#about"
                  onClick={(e) => {
                    if (location.pathname === '/') {
                      e.preventDefault();
                      const aboutSection = document.getElementById('about');
                      if (aboutSection) {
                        aboutSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }
                    setMobileMenuOpen(false);
                  }}
                  className={`transition-colors ${isWhiteNav ? 'text-blue-600 hover:text-cyan-500' : 'text-white hover:text-cyan-400'}`}
                >
                  About Me
                </a>
                <Link
                  to="/education"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`transition-colors ${isWhiteNav ? 'text-blue-600 hover:text-cyan-500' : 'text-white hover:text-cyan-400'}`}
                >
                  Education
                </Link>
                <Link
                  to="/projects"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`transition-colors ${isWhiteNav ? 'text-blue-600 hover:text-cyan-500' : 'text-white hover:text-cyan-400'}`}
                >
                  Projects
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}