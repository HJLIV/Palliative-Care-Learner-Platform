import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, Volume2, VolumeX, AlertCircle } from "lucide-react";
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
  const [volume, setVolume] = useState(1);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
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
    
    const updateDuration = () => setDuration(audio.duration);
    
    const handleEnded = () => {
      setIsPlaying(false);
      setHasCompleted(true);
      if (onComplete) {
        onComplete();
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [onComplete, hasStarted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newTime = (parseFloat(e.target.value) / 100) * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const completionPercentage = Math.floor(progress);

  return (
    <div className={`border-2 rounded-lg p-4 mb-6 max-w-2xl mx-auto ${
      hasCompleted 
        ? 'bg-green-50 border-green-300' 
        : hasStarted 
        ? 'bg-amber-50 border-amber-300' 
        : 'bg-red-50 border-red-300'
    }`}>
      <audio ref={audioRef} src={audioFile} preload="metadata" />
      
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
          hasCompleted 
            ? 'bg-green-600' 
            : hasStarted 
            ? 'bg-amber-600' 
            : 'bg-red-600'
        }`}>
          {hasCompleted ? (
            <Volume2 className="text-white" size={20} />
          ) : (
            <AlertCircle className="text-white" size={20} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 text-sm leading-tight">{title}</h3>
            <span className="text-xs font-medium px-2 py-1 rounded bg-red-100 text-red-800">
              MANDATORY
            </span>
          </div>
          <p className="text-xs text-gray-700 mb-1">{description}</p>
          <p className="text-xs text-gray-600">
            {role === 'clinician' ? 'Required for Healthcare Professionals' : 'Required for Care Providers'}
            {hasCompleted && ' - ✓ Completed'}
            {hasStarted && !hasCompleted && ` - ${completionPercentage}% listened`}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {/* Progress Bar */}
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <span className="w-10 text-right">{formatTime(currentTime)}</span>
          <div className="flex-1 relative">
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleSeek}
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, ${
                  hasCompleted ? '#16a34a' : hasStarted ? '#d97706' : '#dc2626'
                } 0%, ${
                  hasCompleted ? '#16a34a' : hasStarted ? '#d97706' : '#dc2626'
                } ${progress}%, #e5e7eb ${progress}%, #e5e7eb 100%)`
              }}
            />
          </div>
          <span className="w-10">{formatTime(duration)}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              onClick={togglePlay}
              size="sm"
              className={`h-8 w-8 rounded-full p-0 ${
                hasCompleted 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : hasStarted 
                  ? 'bg-amber-600 hover:bg-amber-700' 
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </Button>
            
            <div className="flex items-center gap-1">
              <Button
                onClick={toggleMute}
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-gray-600 hover:text-gray-800"
              >
                {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
              </Button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #6b7280 0%, #6b7280 ${(isMuted ? 0 : volume) * 100}%, #e5e7eb ${(isMuted ? 0 : volume) * 100}%, #e5e7eb 100%)`
                }}
              />
            </div>
          </div>
          
          <div className="text-xs text-gray-600">
            {hasCompleted ? 'Training Complete' : 'Required Training'}
          </div>
        </div>
      </div>

      {!hasStarted && (
        <div className="mt-3 p-2 bg-red-100 border border-red-200 rounded text-xs text-red-800">
          <AlertCircle size={12} className="inline mr-1" />
          You must listen to this audio content to proceed with your training.
        </div>
      )}
    </div>
  );
}