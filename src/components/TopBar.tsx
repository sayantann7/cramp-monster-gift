import { Music, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface TopBarProps {
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export function TopBar({
  sfxEnabled,
  onToggleSfx,
  musicEnabled,
  onToggleMusic,
  reducedMotion,
  onToggleReducedMotion,
}: TopBarProps) {
  const handleSfxClick = () => {
    const next = !sfxEnabled;
    onToggleSfx();
    soundEngine.setSfxEnabled(next);
    if (next) soundEngine.playPop();
  };

  const handleMusicClick = () => {
    const next = !musicEnabled;
    onToggleMusic();
    soundEngine.setMusicEnabled(next);
  };

  return (
    <div className="fixed top-3 right-3 z-40 flex items-center gap-1.5 sm:top-4 sm:right-4 sm:gap-2">
      <button
        type="button"
        onClick={handleSfxClick}
        aria-label={sfxEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
        title={sfxEnabled ? 'Sound Effects: On' : 'Sound Effects: Off'}
        className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#FFF9F0]/85 text-[#56364E] shadow-sm ring-2 ring-white/90 backdrop-blur-md transition hover:scale-105 active:scale-95 cursor-pointer"
      >
        {sfxEnabled ? <Volume2 className="h-4 w-4 sm:h-[18px] sm:w-[18px]" /> : <VolumeX className="h-4 w-4 sm:h-[18px] sm:w-[18px] opacity-60" />}
      </button>

      <button
        type="button"
        onClick={handleMusicClick}
        aria-label={musicEnabled ? 'Pause background music' : 'Play background music'}
        title={musicEnabled ? 'Music: On' : 'Music: Off'}
        className={`flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-bold shadow-sm ring-2 ring-white/90 backdrop-blur-md transition hover:scale-105 active:scale-95 cursor-pointer sm:h-10 ${
          musicEnabled
            ? 'bg-[#FFD6E5] text-[#56364E]'
            : 'bg-[#FFF9F0]/85 text-[#7E5A75]'
        }`}
      >
        <Music className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">{musicEnabled ? 'Music On' : 'Music'}</span>
      </button>

      <button
        type="button"
        onClick={onToggleReducedMotion}
        aria-label={reducedMotion ? 'Enable full animations' : 'Reduce animations'}
        title={reducedMotion ? 'Animations: Calm' : 'Animations: Full'}
        className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full shadow-sm ring-2 ring-white/90 backdrop-blur-md transition hover:scale-105 active:scale-95 cursor-pointer ${
          reducedMotion
            ? 'bg-[#E8DDFD] text-[#56364E]'
            : 'bg-[#FFF9F0]/85 text-[#7E5A75]'
        }`}
      >
        <Sparkles className={`h-4 w-4 sm:h-[18px] sm:w-[18px] ${reducedMotion ? 'opacity-45' : ''}`} />
      </button>
    </div>
  );
}
