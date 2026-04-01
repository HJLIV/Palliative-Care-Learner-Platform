import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import audioFile from "@assets/Compassionate Nursing_ Guiding Palliative and End-of-Life Care_1750187714377.mp3";

interface AudioPlayerProps {
  title?: string;
  description?: string;
}

export default function AudioPlayer({ 
  title = "Compassionate Nursing: Guiding Palliative and End-of-Life Care",
  description = "Optional listening to enhance your learning experience"
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);
    const handleError = () => setHasError(true);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => setHasError(true));
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const newTime = (parseFloat(e.target.value) / 100) * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time: number) => {
    if (!isFinite(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (hasError) return null;

  return (
    <div className="bg-white/90 backdrop-blur-sm border border-gray-100/80 rounded-xl p-4 max-w-2xl mx-auto shadow-sm">
      <audio ref={audioRef} src={audioFile} preload="metadata" />
      
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
          <Volume2 className="text-teal-600" size={16} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 text-xs leading-tight truncate font-sans">{title}</h4>
          <p className="text-[10px] text-gray-400">{description}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={togglePlay}
          size="sm"
          variant="ghost"
          className="w-8 h-8 p-0 rounded-full hover:bg-teal-50 text-teal-600"
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </Button>

        <span className="text-[10px] text-gray-400 w-8 text-right tabular-nums">{formatTime(currentTime)}</span>

        <div className="flex-1">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="w-full h-1 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, hsl(174, 62%, 38%) 0%, hsl(174, 62%, 38%) ${progress}%, hsl(0, 0%, 92%) ${progress}%, hsl(0, 0%, 92%) 100%)`
            }}
          />
        </div>

        <span className="text-[10px] text-gray-400 w-8 tabular-nums">{formatTime(duration)}</span>

        <button onClick={toggleMute} className="text-gray-400 hover:text-gray-600 transition-colors">
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>
    </div>
  );
}
