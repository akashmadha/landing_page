import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ChevronDown, Play, Music, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    
    tl.fromTo('.hero-title', 
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo('.hero-subtitle',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo('.hero-cta',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('.hero-scroll',
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.2'
    );

    // Floating animation for background elements
    gsap.to('.floating-element', {
      y: -20,
      duration: 2,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 0.3
    });

    // Music note animation
    gsap.to('.music-note', {
      rotation: 360,
      duration: 3,
      ease: 'none',
      repeat: -1
    });
  }, []);

  const scrollToNext = () => {
    const musicSection = document.querySelector('#music-player');
    if (musicSection) {
      musicSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-element absolute top-20 left-10 w-32 h-32 bg-[rgb(50,96,168)]/20 rounded-full blur-xl"></div>
        <div className="floating-element absolute top-40 right-20 w-48 h-48 bg-purple-500/20 rounded-full blur-xl"></div>
        <div className="floating-element absolute bottom-20 left-1/4 w-40 h-40 bg-blue-500/15 rounded-full blur-xl"></div>
        
        {/* Music Notes */}
        <div className="music-note absolute top-32 right-32 text-4xl text-white/30">♪</div>
        <div className="music-note absolute bottom-32 left-32 text-3xl text-white/30">♫</div>
        <div className="music-note absolute top-1/2 left-16 text-2xl text-white/20">♩</div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Title */}
          <h1 className="hero-title text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[rgb(50,96,168)] to-purple-500 bg-clip-text text-transparent">
              Your Music
            </span>
            <br />
            <span className="text-white">Universe</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Discover the rhythm of creativity. Experience your personal collection of 
            original compositions and curated playlists that tell your musical story.
          </p>

          {/* Stats */}
          <div className="hero-stats flex justify-center items-center space-x-8 mb-8 text-white/70">
            <div className="flex items-center space-x-2">
              <Music className="h-5 w-5" />
              <span className="text-lg">50+ Songs</span>
            </div>
            <div className="flex items-center space-x-2">
              <Headphones className="h-5 w-5" />
              <span className="text-lg">10K+ Plays</span>
            </div>
            <div className="flex items-center space-x-2">
              <Play className="h-5 w-5" />
              <span className="text-lg">15 Playlists</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              onClick={() => document.querySelector('#music-player')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white px-8 py-4 text-lg rounded-full"
            >
              <Play className="h-5 w-5 mr-2" />
              Start Listening
            </Button>
            <Button 
              variant="outline"
              onClick={() => document.querySelector('#featured-songs')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg rounded-full"
            >
              Explore Songs
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="hero-scroll">
            <button 
              onClick={scrollToNext}
              className="text-white/70 hover:text-white transition-colors duration-300 animate-bounce"
            >
              <ChevronDown size={32} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;