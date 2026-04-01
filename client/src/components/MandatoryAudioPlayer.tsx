import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, Volume2, VolumeX, AlertCircle, CheckCircle } from "lucide-react";
import audioFile from "@assets/Nurse Supportive Care Guide_1750187970988.wav";

interface MandatoryAudioPlayerProps {
  title?: string;
  description?: string;
  onComplete?: () => void;
  role: 'clinician' | 'carer';
}

export default function MandatoryAudioPlayer({ 
  title = "Nurse Supportive Care Guide",
  description = "Mandatory listening for all learners",
  onComplete,
  role
}: MandatoryAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
      if (!hasStarted && audio.currentTime > 0) {
        setHasStarted(true);
      }
    };
    
    const updateDuration = () => {
      setDuration(audio.duration);
      setIsLoading(false);
    };
    
    const handleEnded = () => {
      setIsPlaying(false);
      setHasCompleted(true);
      if (onComplete) onComplete();
    };

    const handleError = () => {
      setHasError(true);
      setIsLoading(false);
    };

    const handleWaiting = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, [onComplete, hasStarted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      audio.play().then(() => {
        setIsPlaying(true);
        setIsLoading(false);
      }).catch(() => {
        setHasError(true);
        setIsLoading(false);
      });
    }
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

  if (hasError) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 max-w-2xl mx-auto">
        <div className="flex items-center gap-2 text-amber-700 text-sm">
          <AlertCircle size={16} />
          <span>Audio content is temporarily unavailable. You may continue with your training.</span>
        </div>
      </div>
    );
  }

  const accentColor = hasCompleted ? 'teal' : hasStarted ? 'amber' : 'rose';

  return (
    <div className={`rounded-xl p-4 max-w-2xl mx-auto border-2 transition-colors duration-300 ${
      hasCompleted 
        ? 'bg-teal-50/50 border-teal-200' 
        : hasStarted 
        ? 'bg-amber-50/50 border-amber-200' 
        : 'bg-rose-50/50 border-rose-200'
    }`}>
      <audio ref={audioRef} src={audioFile} preload="metadata" />
      
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
          hasCompleted ? 'bg-teal-500 text-white' : hasStarted ? 'bg-amber-500 text-white' : 'bg-rose-500 text-white'
        }`}>
          {hasCompleted ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h4 className="font-medium text-gray-900 text-xs font-sans truncate">{title}</h4>
            <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded uppercase tracking-wide ${
              hasCompleted ? 'bg-teal-100 text-teal-700' : 'bg-rose-100 text-rose-700'
            }`}>
              {hasCompleted ? 'Done' : 'Required'}
            </span>
          </div>
          <p className="text-[10px] text-gray-500">
            {role === 'clinician' ? 'Required for Healthcare Professionals' : 'Required for Care Providers'}
            {hasStarted && !hasCompleted && ` \u2022 ${Math.floor(progress)}% listened`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={togglePlay}
          size="sm"
          variant="ghost"
          disabled={isLoading}
          className={`w-8 h-8 p-0 rounded-full ${
            hasCompleted 
              ? 'hover:bg-teal-100 text-teal-600' 
              : hasStarted 
              ? 'hover:bg-amber-100 text-amber-600' 
              : 'hover:bg-rose-100 text-rose-600'
          }`}
        >
          {isLoading ? (
            <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : isPlaying ? (
            <Pause size={14} />
          ) : (
            <Play size={14} />
          )}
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
              background: `linear-gradient(to right, ${
                hasCompleted ? 'hsl(174, 60%, 40%)' : hasStarted ? 'hsl(38, 90%, 50%)' : 'hsl(350, 60%, 55%)'
              } 0%, ${
                hasCompleted ? 'hsl(174, 60%, 40%)' : hasStarted ? 'hsl(38, 90%, 50%)' : 'hsl(350, 60%, 55%)'
              } ${progress}%, hsl(0, 0%, 88%) ${progress}%, hsl(0, 0%, 88%) 100%)`
            }}
          />
        </div>

        <span className="text-[10px] text-gray-400 w-8 tabular-nums">{formatTime(duration)}</span>

        <button onClick={toggleMute} className="text-gray-400 hover:text-gray-600 transition-colors">
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>

      {!hasStarted && !hasCompleted && (
        <div className="mt-3 flex items-center gap-1.5 text-rose-600">
          <AlertCircle size={12} />
          <span className="text-[10px] font-medium">You must listen to this audio to proceed with your training.</span>
        </div>
      )}
    </div>
  );
}
