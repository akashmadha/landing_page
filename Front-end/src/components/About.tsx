import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Music, Headphones, Mic, Piano, Guitar, Drum } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const skills = [
    {
      icon: Music,
      title: "Music Production",
      description: "Creating unique soundscapes with professional DAWs and cutting-edge techniques."
    },
    {
      icon: Mic,
      title: "Vocal Recording",
      description: "Capturing pristine vocals with studio-quality equipment and techniques."
    },
    {
      icon: Piano,
      title: "Piano & Keys",
      description: "Classical training meets modern composition and arrangement."
    },
    {
      icon: Guitar,
      title: "Guitar & Strings",
      description: "From acoustic melodies to electric riffs and everything in between."
    },
    {
      icon: Drum,
      title: "Rhythm & Percussion",
      description: "Creating dynamic beats and rhythmic foundations for any genre."
    },
    {
      icon: Headphones,
      title: "Sound Design",
      description: "Crafting unique sounds and textures for immersive audio experiences."
    }
  ];

  useEffect(() => {
    // Animate about section
    gsap.fromTo('.about-content',
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 70%',
        }
      }
    );

    gsap.fromTo('.about-image',
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top 70%',
        }
      }
    );

    // Animate skill cards
    gsap.fromTo('.skill-card',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
        }
      }
    );

    // Stats counter animation
    gsap.fromTo('.stat-number',
      { innerText: 0 },
      {
        innerText: (i, el) => el.dataset.target,
        duration: 2,
        ease: 'power2.out',
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <div className="about-content">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              About <span className="bg-gradient-to-r from-[rgb(50,96,168)] to-purple-500 bg-clip-text text-transparent">My Music</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-300">
              <p>
                I'm a passionate musician and producer with a deep love for creating unique 
                soundscapes that tell stories and evoke emotions. My journey in music spans 
                across multiple genres, from ambient electronic to acoustic folk.
              </p>
              <p>
                With over 8 years of experience in music production, I've developed a signature 
                sound that blends organic instruments with electronic elements. Each track is 
                crafted with attention to detail, ensuring every note serves the story.
              </p>
              <p>
                When I'm not in the studio, you'll find me exploring new sounds, collaborating 
                with fellow musicians, or teaching others the art of music production. Music 
                is not just what I do—it's who I am.
              </p>
            </div>

            <div className="mt-8">
              <button className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white px-8 py-3 rounded-full transition-all duration-300">
                Listen to My Story
              </button>
            </div>
          </div>

          {/* Image/Visual Element */}
          <div className="about-image">
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl relative overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Music className="w-16 h-16 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold">Studio Sessions</h3>
                    <p className="text-white/80">Where magic happens</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[rgb(50,96,168)]/20 rounded-full blur-xl animate-float"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="mb-20">
            <h3 className="text-3xl font-bold text-center mb-12 text-white">
            My <span className="bg-gradient-to-r from-[rgb(50,96,168)] to-purple-500 bg-clip-text text-transparent">Musical</span> Skills
          </h3>
          <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="skill-card bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl text-center hover:scale-105 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[rgb(50,96,168)] to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <skill.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold mb-3 text-white">{skill.title}</h4>
                <p className="text-gray-300">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[rgb(50,96,168)] mb-2">
                <span className="stat-number" data-target="50">0</span>+
              </div>
              <p className="text-gray-300">Original Tracks</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[rgb(50,96,168)] mb-2">
                <span className="stat-number" data-target="15">0</span>+
              </div>
              <p className="text-gray-300">Playlists Created</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[rgb(50,96,168)] mb-2">
                <span className="stat-number" data-target="8">0</span>+
              </div>
              <p className="text-gray-300">Years Experience</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[rgb(50,96,168)] mb-2">
                <span className="stat-number" data-target="10">0</span>K+
              </div>
              <p className="text-gray-300">Total Plays</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;