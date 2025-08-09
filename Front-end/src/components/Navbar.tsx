import { useState, useEffect } from 'react';
import { Menu, X, Music, Headphones, Upload, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';

interface NavbarProps {
  token: string | null;
  user: any;
  onShowLogin: () => void;
  onLogout: () => void;
}

const Navbar = ({ token, user, onShowLogin, onLogout }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Animate navbar on mount
    gsap.fromTo('.navbar', 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    
    if (!isOpen) {
      gsap.fromTo('.mobile-menu',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
    }
  };

  const navItems = [
    { name: 'Home', href: '#home', icon: Music },
    { name: 'Player', href: '#music-player', icon: Headphones },
    { name: 'Songs', href: '#featured-songs', icon: Music },
    { name: 'Playlists', href: '#playlists', icon: Headphones },
    { name: 'About', href: '#about', icon: Music },
    { name: 'Contact', href: '#contact', icon: Music },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`navbar fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/10 backdrop-blur-md border-b border-white/20' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-white flex items-center space-x-2">
            <Music className="h-8 w-8 text-[rgb(50,96,168)]" />
            <span className="bg-gradient-to-r from-[rgb(50,96,168)] to-purple-500 bg-clip-text text-transparent">
              MusicLab
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-white/80 hover:text-white transition-colors duration-300 relative group flex items-center space-x-1"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[rgb(50,96,168)] group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {token ? (
              <>
                <div className="flex items-center space-x-2 text-white">
                  <User className="h-4 w-4" />
                  <span className="text-sm">{user?.username}</span>
                </div>
                <Link to="/admin">
                  <Button className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white px-4 py-2 rounded-full text-sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Admin
                  </Button>
                </Link>
                <Button
                  onClick={onLogout}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 px-4 py-2 rounded-full text-sm"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Button
                onClick={onShowLogin}
                className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white px-6 py-2 rounded-full"
              >
                Login
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white hover:text-[rgb(50,96,168)] transition-colors duration-300"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="mobile-menu md:hidden mt-4 pb-4 bg-white/10 backdrop-blur-md rounded-lg p-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-white hover:text-[rgb(50,96,168)] transition-colors duration-300 text-left py-2 flex items-center space-x-2"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </button>
              ))}
              
              {/* Mobile Auth Section */}
              <div className="border-t border-white/20 pt-4 mt-4">
                {token ? (
                  <>
                    <div className="flex items-center space-x-2 text-white mb-3">
                      <User className="h-4 w-4" />
                      <span className="text-sm">{user?.username}</span>
                    </div>
                    <Link to="/admin" className="block">
                      <Button className="w-full bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white mb-2">
                        <Upload className="h-4 w-4 mr-2" />
                        Admin Dashboard
                      </Button>
                    </Link>
                    <Button
                      onClick={onLogout}
                      variant="outline"
                      className="w-full border-white/20 text-white hover:bg-white/10"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={onShowLogin}
                    className="w-full bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white"
                  >
                    Login
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;