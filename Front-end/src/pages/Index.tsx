import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MusicPlayer from '@/components/MusicPlayer';
import FeaturedSongs from '@/components/FeaturedSongs';
import Playlists from '@/components/Playlists';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

interface IndexProps {
  token: string | null;
  user: any;
  onShowLogin: () => void;
  onLogout: () => void;
}

const Index = ({ token, user, onShowLogin, onLogout }: IndexProps) => {
  useEffect(() => {
    // Enable smooth scrolling and set up scroll triggers
    gsap.config({ nullTargetWarn: false });
    
    // Global scroll animations
    gsap.utils.toArray('section').forEach((section: any) => {
      gsap.fromTo(section,
        { opacity: 0.8 },
        {
          opacity: 1,
          duration: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 50%',
            end: 'bottom 50%',
            scrub: 1
          }
        }
      );
    });

    // Parallax effect for background elements
    gsap.utils.toArray('.floating-element').forEach((element: any) => {
      gsap.to(element, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-x-hidden">
      <Navbar 
        token={token}
        user={user}
        onShowLogin={onShowLogin}
        onLogout={onLogout}
      />
      <main>
        <Hero />
        <MusicPlayer />
        <FeaturedSongs />
        <Playlists />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
