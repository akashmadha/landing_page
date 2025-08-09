import { useState } from 'react';
import { Play, Heart, MoreHorizontal, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const FeaturedSongs = () => {
  const [likedSongs, setLikedSongs] = useState<Set<string>>(new Set());

  const featuredSongs = [
    {
      id: '1',
      title: 'Midnight Serenade',
      artist: 'Your Name',
      duration: '3:45',
      genre: 'Ambient',
      cover: '/api/placeholder/200/200',
      plays: '12.5K'
    },
    {
      id: '2',
      title: 'Ethereal Dreams',
      artist: 'Your Name',
      duration: '4:20',
      genre: 'Electronic',
      cover: '/api/placeholder/200/200',
      plays: '8.9K'
    },
    {
      id: '3',
      title: 'Ocean Waves',
      artist: 'Your Name',
      duration: '5:15',
      genre: 'Chill',
      cover: '/api/placeholder/200/200',
      plays: '15.2K'
    },
    {
      id: '4',
      title: 'Starlight Journey',
      artist: 'Your Name',
      duration: '3:58',
      genre: 'Synthwave',
      cover: '/api/placeholder/200/200',
      plays: '6.7K'
    },
    {
      id: '5',
      title: 'Desert Wind',
      artist: 'Your Name',
      duration: '4:33',
      genre: 'World',
      cover: '/api/placeholder/200/200',
      plays: '9.1K'
    },
    {
      id: '6',
      title: 'Neon Lights',
      artist: 'Your Name',
      duration: '3:27',
      genre: 'Retro',
      cover: '/api/placeholder/200/200',
      plays: '11.3K'
    }
  ];

  const toggleLike = (songId: string) => {
    const newLikedSongs = new Set(likedSongs);
    if (newLikedSongs.has(songId)) {
      newLikedSongs.delete(songId);
    } else {
      newLikedSongs.add(songId);
    }
    setLikedSongs(newLikedSongs);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Featured Songs</h2>
          <p className="text-gray-300 text-lg">Discover your latest musical creations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSongs.map((song) => (
            <Card
              key={song.id}
              className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300 group cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="relative mb-4">
                  <div className="aspect-square rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">🎵</span>
                    </div>
                  </div>
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      size="icon"
                      className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white h-12 w-12 rounded-full"
                    >
                      <Play className="h-6 w-6 ml-1" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {song.title}
                    </h3>
                    <p className="text-gray-300 text-sm">{song.artist}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">
                        {song.genre}
                      </span>
                      <div className="flex items-center text-gray-400 text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        {song.duration}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleLike(song.id)}
                        className={`h-8 w-8 ${
                          likedSongs.has(song.id)
                            ? 'text-red-500 hover:text-red-400'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${
                          likedSongs.has(song.id) ? 'fill-current' : ''
                        }`} />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-gray-400 hover:text-white"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="text-xs text-gray-400">
                    {song.plays} plays
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white px-8 py-3 rounded-full">
            View All Songs
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSongs; 