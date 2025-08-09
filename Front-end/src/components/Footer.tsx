import { useEffect } from 'react';
import { gsap } from 'gsap';
import { Github, Twitter, Instagram, Linkedin, Mail, Music, Headphones, Play } from 'lucide-react';

const Footer = () => {
  useEffect(() => {
    gsap.fromTo('.footer-content',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.footer-content',
          start: 'top 90%',
        }
      }
    );
  }, []);

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: '#', label: 'Email' }
  ];

  const footerLinks = [
    {
      title: 'Music',
      links: [
        { name: 'Featured Songs', href: '#featured-songs' },
        { name: 'Playlists', href: '#playlists' },
        { name: 'Music Player', href: '#music-player' },
        { name: 'Latest Releases', href: '#' },
        { name: 'Live Performances', href: '#' }
      ]
    },
    {
      title: 'Services',
      links: [
        { name: 'Music Production', href: '#' },
        { name: 'Vocal Recording', href: '#' },
        { name: 'Mixing & Mastering', href: '#' },
        { name: 'Sound Design', href: '#' },
        { name: 'Collaboration', href: '#' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Music Blog', href: '#' },
        { name: 'Production Tips', href: '#' },
        { name: 'Free Samples', href: '#' },
        { name: 'Equipment Guide', href: '#' },
        { name: 'Studio Sessions', href: '#' }
      ]
    }
  ];

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-white/5 backdrop-blur-lg border-t border-white/20">
      <div className="container mx-auto px-6 py-16">
        <div className="footer-content">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="text-3xl font-bold text-white flex items-center space-x-2 mb-4">
                <Music className="h-8 w-8 text-[rgb(50,96,168)]" />
                <span className="bg-gradient-to-r from-[rgb(50,96,168)] to-purple-500 bg-clip-text text-transparent">
                  MusicLab
                </span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Creating unique musical experiences through innovative production, 
                heartfelt compositions, and cutting-edge sound design. 
                Let's make music that moves you.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 hover:bg-[rgb(50,96,168)] rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group border border-white/20"
                  >
                    <social.icon className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            {footerLinks.map((section, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold mb-4 text-white">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <button
                        onClick={() => scrollToSection(link.href)}
                        className="text-gray-300 hover:text-[rgb(50,96,168)] transition-colors duration-300"
                      >
                        {link.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Section */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-xl font-semibold mb-2 text-white">Stay in the Loop</h3>
                <p className="text-gray-300">
                  Get notified about new releases, exclusive content, and upcoming performances.
                </p>
              </div>
              <div className="flex space-x-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg focus:ring-2 focus:ring-[rgb(50,96,168)] focus:border-transparent transition-all duration-300 text-white placeholder-gray-400"
                />
                <button className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white px-6 py-3 rounded-lg transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/20">
            <div className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2024 MusicLab. All rights reserved. Made with ♪ and ❤️
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-[rgb(50,96,168)] transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-[rgb(50,96,168)] transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-300 hover:text-[rgb(50,96,168)] transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <button
        onClick={() => scrollToSection('#home')}
        className="fixed bottom-8 right-8 w-12 h-12 bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300 shadow-lg z-40"
        aria-label="Back to top"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;