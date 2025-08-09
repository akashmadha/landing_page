import { useState } from 'react';
import { Play, Music, Heart, Clock, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Playlists = () => {
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);

  const playlists = [
    {
      id: '1',
      name: 'Late Night Vibes',
      description: 'Perfect for those quiet moments',
      songCount: 12,
      duration: '45:23',
      followers: '2.3K',
      cover: '/api/placeholder/300/300',
      mood: 'Chill',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: '2',
      name: 'Energy Boost',
      description: 'Get pumped with these high-energy tracks',
      songCount: 8,
      duration: '32:15',
      followers: '1.8K',
      cover: '/api/placeholder/300/300',
      mood: 'Energetic',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: '3',
      name: 'Study Focus',
      description: 'Instrumental tracks for deep concentration',
      songCount: 15,
      duration: '58:42',
      followers: '3.1K',
      cover: '/api/placeholder/300/300',
      mood: 'Focus',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: '4',
      name: 'Road Trip',
      description: 'The perfect soundtrack for your journey',
      songCount: 20,
      duration: '1:15:30',
      followers: '4.2K',
      cover: '/api/placeholder/300/300',
      mood: 'Adventure',
      color: 'from-green-500 to-teal-500'
    },
    {
      id: '5',
      name: 'Rainy Day',
      description: 'Cozy tunes for gloomy weather',
      songCount: 10,
      duration: '38:15',
      followers: '1.5K',
      cover: '/api/placeholder/300/300',
      mood: 'Cozy',
      color: 'from-gray-500 to-blue-500'
    },
    {
      id: '6',
      name: 'Workout Mix',
      description: 'High-intensity beats for your training',
      songCount: 14,
      duration: '52:08',
      followers: '2.7K',
      cover: '/api/placeholder/300/300',
      mood: 'Intense',
      color: 'from-red-500 to-orange-500'
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Your Playlists</h2>
          <p className="text-gray-300 text-lg">Curated collections for every mood</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {playlists.map((playlist) => (
            <Card
              key={playlist.id}
              className={`bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300 group cursor-pointer ${
                selectedPlaylist === playlist.id ? 'ring-2 ring-[rgb(50,96,168)]' : ''
              }`}
              onClick={() => setSelectedPlaylist(playlist.id)}
            >
              <CardContent className="p-6">
                <div className="relative mb-4">
                  <div className={`aspect-square rounded-lg bg-gradient-to-br ${playlist.color} overflow-hidden`}>
                    <div className="w-full h-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
                      <Music className="h-12 w-12 text-white" />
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

                  {/* Mood Badge */}
                  <div className="absolute top-2 left-2">
                    <span className="text-xs bg-black/50 text-white px-2 py-1 rounded-full backdrop-blur-sm">
                      {playlist.mood}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {playlist.name}
                    </h3>
                    <p className="text-gray-300 text-sm">{playlist.description}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Music className="h-3 w-3 mr-1" />
                        {playlist.songCount} songs
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {playlist.duration}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      {playlist.followers}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[rgb(50,96,168)] hover:text-[rgb(50,96,168)]/80 hover:bg-white/10"
                    >
                      <Heart className="h-4 w-4 mr-1" />
                      Follow
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/10"
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Play All
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white px-8 py-3 rounded-full">
            Create New Playlist
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Playlists; 