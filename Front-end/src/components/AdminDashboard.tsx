import { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Upload, 
  Music, 
  Trash2, 
  Play, 
  Pause, 
  Download, 
  Edit, 
  Plus,
  Search,
  Filter,
  Calendar,
  User,
  FileAudio,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { buildApiUrl } from '@/lib/config';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Song {
  id: number;
  title: string;
  artist: string;
  filename: string;
  originalName: string;
  size: number;
  mimetype: string;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
  duration: string;
}

interface AdminDashboardProps {
  token: string;
  user: any;
}

const AdminDashboard = ({ token, user }: AdminDashboardProps) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    artist: '',
    duration: ''
  });
  const [currentlyPlaying, setCurrentlyPlaying] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowedTypes = [
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/ogg',
    'audio/m4a',
    'audio/aac',
    'audio/flac'
  ];

  const maxFileSize = 50 * 1024 * 1024; // 50MB

  // Fetch songs on component mount
  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    try {
      const response = await fetch(buildApiUrl('/api/songs'));
      const data = await response.json();
      setSongs(data.songs || []);
    } catch (error) {
      setError('Failed to fetch songs');
    }
  };

  const validateFile = (file: File): string | null => {
    if (!allowedTypes.includes(file.type)) {
      return 'Only audio files (MP3, WAV, OGG, M4A, AAC, FLAC) are allowed.';
    }
    
    if (file.size > maxFileSize) {
      return 'File size must be less than 50MB.';
    }
    
    return null;
  };

  const handleFileUpload = async (file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setUploading(true);
    setUploadProgress(0);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('song', file);
    formData.append('title', uploadForm.title || file.name.replace(/\.[^/.]+$/, ""));
    formData.append('artist', uploadForm.artist || 'Your Name');
    formData.append('duration', uploadForm.duration || '0:00');

    try {
      const xhr = new XMLHttpRequest();
      
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const progress = (event.loaded / event.total) * 100;
          setUploadProgress(progress);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 201) {
          const response = JSON.parse(xhr.responseText);
          setSuccess('Song uploaded successfully!');
          setUploadForm({ title: '', artist: '', duration: '' });
          setShowUploadForm(false);
          setUploadProgress(0);
          fetchSongs(); // Refresh the list
        } else {
          const errorResponse = JSON.parse(xhr.responseText);
          setError(errorResponse.error || 'Upload failed');
        }
        setUploading(false);
      });

      xhr.addEventListener('error', () => {
        setError('Network error. Please try again.');
        setUploading(false);
      });

      xhr.open('POST', buildApiUrl('/api/songs/upload'));
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      xhr.send(formData);

    } catch (error) {
      setError('Upload failed. Please try again.');
      setUploading(false);
    }
  };

  const handleDeleteSong = async (songId: number) => {
    if (!confirm('Are you sure you want to delete this song?')) {
      return;
    }

    try {
      const response = await fetch(buildApiUrl(`/api/songs/${songId}`), {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setSuccess('Song deleted successfully!');
        fetchSongs(); // Refresh the list
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Failed to delete song');
      }
    } catch (error) {
      setError('Failed to delete song');
    }
  };

  const handlePlaySong = (songId: number, url: string) => {
    if (currentlyPlaying === songId) {
      audioRef.current?.pause();
      setCurrentlyPlaying(null);
    } else {
      if (audioRef.current) {
        audioRef.current.src = buildApiUrl(url);
        audioRef.current.play();
        setCurrentlyPlaying(songId);
      }
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-gray-300">Manage your music library</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-white">
              <User className="h-4 w-4 inline mr-2" />
              {user?.username}
            </div>
            <Button
              onClick={() => setShowUploadForm(!showUploadForm)}
              className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Upload Song
            </Button>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <Alert className="bg-red-500/20 border-red-500/50 mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-red-200">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="bg-green-500/20 border-green-500/50 mb-6">
            <CheckCircle className="h-4 w-4" />
            <AlertDescription className="text-green-200">
              {success}
            </AlertDescription>
          </Alert>
        )}

        {/* Upload Form */}
        {showUploadForm && (
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 mb-8">
            <CardHeader>
              <CardTitle className="text-white">Upload New Song</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="title" className="text-white">Title</Label>
                  <Input
                    id="title"
                    value={uploadForm.title}
                    onChange={(e) => setUploadForm({...uploadForm, title: e.target.value})}
                    placeholder="Song title"
                    className="bg-white/10 border-white/20 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="artist" className="text-white">Artist</Label>
                  <Input
                    id="artist"
                    value={uploadForm.artist}
                    onChange={(e) => setUploadForm({...uploadForm, artist: e.target.value})}
                    placeholder="Artist name"
                    className="bg-white/10 border-white/20 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="duration" className="text-white">Duration</Label>
                  <Input
                    id="duration"
                    value={uploadForm.duration}
                    onChange={(e) => setUploadForm({...uploadForm, duration: e.target.value})}
                    placeholder="0:00"
                    className="bg-white/10 border-white/20 text-white"
                  />
                </div>
              </div>

              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
                  isDragOver
                    ? 'border-[rgb(50,96,168)] bg-[rgb(50,96,168)]/10'
                    : 'border-white/20 hover:border-white/40'
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <div className="bg-[rgb(50,96,168)] p-4 rounded-full">
                      <Upload className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {uploading ? 'Uploading...' : 'Drop your audio file here'}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      or click to browse files
                    </p>
                  </div>

                  <div className="text-xs text-gray-400 space-y-1">
                    <p>Supported formats: MP3, WAV, OGG, M4A, AAC, FLAC</p>
                    <p>Maximum file size: 50MB</p>
                  </div>
                </div>
              </div>

              {uploading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-300">
                    <span>Uploading...</span>
                    <span>{Math.round(uploadProgress)}%</span>
                  </div>
                  <Progress value={uploadProgress} className="w-full" />
                </div>
              )}

              <div className="flex justify-center">
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="bg-[rgb(50,96,168)] hover:bg-[rgb(50,96,168)]/80 text-white px-8 py-3 rounded-full"
                >
                  <FileAudio className="h-5 w-5 mr-2" />
                  Choose Audio File
                </Button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </CardContent>
          </Card>
        )}

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search songs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white"
            />
          </div>
          <div className="text-white">
            {filteredSongs.length} of {songs.length} songs
          </div>
        </div>

        {/* Songs List */}
        <div className="grid gap-6">
          {filteredSongs.length === 0 ? (
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="text-center py-12">
                <Music className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No songs found</h3>
                <p className="text-gray-300">Upload your first song to get started</p>
              </CardContent>
            </Card>
          ) : (
            filteredSongs.map((song) => (
              <Card key={song.id} className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
              <div className="bg-[rgb(50,96,168)] p-3 rounded-lg">
                        <Music className="h-6 w-6 text-white" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-1">{song.title}</h3>
                        <p className="text-gray-300 text-sm mb-2">{song.artist}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-400">
                          <span>{song.duration}</span>
                          <span>{formatFileSize(song.size)}</span>
                          <span>{song.mimetype.split('/')[1].toUpperCase()}</span>
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {formatDate(song.uploadedAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        onClick={() => handlePlaySong(song.id, song.url)}
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20"
                      >
                        {currentlyPlaying === song.id ? (
                          <Pause className="h-4 w-4" />
                        ) : (
                          <Play className="h-4 w-4" />
                        )}
                      </Button>
                      
                        <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20"
                          onClick={() => window.open(buildApiUrl(song.url), '_blank')}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      
                      <Button
                        onClick={() => handleDeleteSong(song.id)}
                        variant="ghost"
                        size="icon"
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Hidden audio element for playback */}
      <audio
        ref={audioRef}
        onEnded={() => setCurrentlyPlaying(null)}
        onError={() => setCurrentlyPlaying(null)}
      />
    </div>
  );
};

export default AdminDashboard; 