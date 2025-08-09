import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Play, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  likes: number;
  duration: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Midnight Echoes",
      description: "A haunting electronic composition blending ambient textures with rhythmic pulses.",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
      tags: ["Electronic", "Ambient", "Dark"],
      likes: 1240,
      duration: "4:32"
    },
    {
      id: 2,
      title: "Neon Dreams",
      description: "Synthwave-inspired track with retro vibes and modern production techniques.",
      image: "https://images.unsplash.com/photo-1571974599782-87624638275e?w=400&h=300&fit=crop",
      tags: ["Synthwave", "Retro", "Upbeat"],
      likes: 856,
      duration: "3:45"
    },
    {
      id: 3,
      title: "Ocean Drift",
      description: "Peaceful ambient soundscape perfect for meditation and relaxation.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
      tags: ["Ambient", "Chill", "Nature"],
      likes: 2100,
      duration: "6:18"
    },
    {
      id: 4,
      title: "Digital Fracture",
      description: "Experimental glitch-hop composition exploring broken digital aesthetics.",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=300&fit=crop",
      tags: ["Glitch", "Experimental", "Hip-Hop"],
      likes: 645,
      duration: "2:58"
    },
    {
      id: 5,
      title: "Cosmic Journey",
      description: "Epic orchestral piece combined with electronic elements for a space adventure.",
      image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=300&fit=crop",
      tags: ["Orchestral", "Electronic", "Epic"],
      likes: 1750,
      duration: "5:42"
    },
    {
      id: 6,
      title: "Urban Pulse",
      description: "High-energy trap beat with modern hip-hop influences and crisp production.",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
      tags: ["Trap", "Hip-Hop", "Urban"],
      likes: 980,
      duration: "3:21"
    }
  ];

  useEffect(() => {
    // Animate section title
    gsap.fromTo('.projects-title',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-title',
          start: 'top 80%',
        }
      }
    );

    // Animate project cards
    gsap.fromTo('.project-card',
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 70%',
        }
      }
    );
  }, []);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 projects-title">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of my latest musical creations and sound design projects.
          </p>
        </div>

        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card group relative bg-card rounded-xl overflow-hidden hover:scale-105 transition-all duration-500 cursor-pointer"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay with Play Button */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300">
                    <Play size={24} fill="currentColor" />
                  </button>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded text-sm">
                  {project.duration}
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary rounded-full text-sm text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Heart size={16} />
                    <span className="text-sm">{project.likes.toLocaleString()}</span>
                  </div>
                  <button className="text-primary hover:text-accent transition-colors duration-300">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;