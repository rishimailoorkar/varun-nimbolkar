import { SoundHigh, SoundOff } from './Icons';
import { useEffect, useRef, useState } from 'react';
import { trackMusicInteraction } from '../utils/analytics';

const TRACK = '/audio/amrita-2-0.mp3';
const CUE_SECONDS = 2 * 60 + 23;
const PLAYER_KEY = 'varun-player-active';
const HOME_INTRO_KEY = 'varun-home-sound-intro-played';

export function HeroAudio() {
  const [enabled, setEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const firstHomeVisit = useRef(sessionStorage.getItem(HOME_INTRO_KEY) !== 'true');
  const wantsPlayback = useRef(firstHomeVisit.current);
  const blockedByPlayer = useRef(sessionStorage.getItem(PLAYER_KEY) === 'true');

  const ensureAudio = () => {
    if (!audioRef.current) {
      const audio = new Audio(TRACK);
      audio.preload = firstHomeVisit.current ? 'metadata' : 'none';
      audio.volume = 0.28;
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  const playFromCue = async (reset = true) => {
    const audio = ensureAudio();
    wantsPlayback.current = true;
    if (blockedByPlayer.current) return;
    try {
      if (reset || audio.currentTime < CUE_SECONDS) audio.currentTime = CUE_SECONDS;
      await audio.play();
      setEnabled(true);
    } catch {
      // Browsers may block audible autoplay until the first user gesture.
      setEnabled(false);
    }
  };

  const stop = () => {
    wantsPlayback.current = false;
    const audio = audioRef.current;
    if (audio) audio.pause();
    setEnabled(false);
  };

  const toggle = () => {
    if (enabled) {
      stop();
      trackMusicInteraction('pause', 'Amrita 2.0', 'hero_audio');
    } else {
      void playFromCue(true);
      trackMusicInteraction('play', 'Amrita 2.0', 'hero_audio');
    }
  };

  useEffect(() => {
    const audio = ensureAudio();
    const begin = () => { if (wantsPlayback.current) void playFromCue(true); };
    const unlock = () => { if (wantsPlayback.current && audio.paused) void playFromCue(true); };
    const replay = () => { if (wantsPlayback.current && !blockedByPlayer.current) void playFromCue(true); };
    const player = (event: StorageEvent | MessageEvent) => {
      if (event instanceof MessageEvent) {
        if (event.origin !== location.origin || event.data?.type !== 'varun-player') return;
        blockedByPlayer.current = !!event.data.playing;
      } else {
        if (event.key !== PLAYER_KEY) return;
        blockedByPlayer.current = event.newValue === 'true';
      }
      if (blockedByPlayer.current) {
        audio.pause();
        setEnabled(false);
      } else if (wantsPlayback.current) {
        void playFromCue(false);
      }
    };
    const visibility = () => {
      if (document.hidden) {
        audio.pause();
        setEnabled(false);
      } else if (wantsPlayback.current) {
        void playFromCue(false);
      }
    };

    if (firstHomeVisit.current) {
      sessionStorage.setItem(HOME_INTRO_KEY, 'true');
      audio.addEventListener('loadedmetadata', begin, { once: true });
      document.addEventListener('pointerdown', unlock, { once: true, capture: true });
      document.addEventListener('keydown', unlock, { once: true, capture: true });
      void playFromCue(true);
    }
    audio.addEventListener('ended', replay);
    window.addEventListener('message', player);
    window.addEventListener('storage', player);
    document.addEventListener('visibilitychange', visibility);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', begin);
      audio.removeEventListener('ended', replay);
      document.removeEventListener('pointerdown', unlock, { capture: true });
      document.removeEventListener('keydown', unlock, { capture: true });
      window.removeEventListener('message', player);
      window.removeEventListener('storage', player);
      document.removeEventListener('visibilitychange', visibility);
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  return <button className="sound-toggle" type="button" onClick={toggle} aria-pressed={enabled} aria-label={enabled ? 'Sound On' : 'Sound Off'}>{enabled ? <SoundHigh width={18} height={18} aria-hidden="true" /> : <SoundOff width={18} height={18} aria-hidden="true" />}<span>{enabled ? 'SOUND ON' : 'SOUND OFF'}</span></button>;
}
