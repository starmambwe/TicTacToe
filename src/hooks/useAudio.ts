import { useCallback, useEffect, useState } from 'react';
import { soundEngine } from '../logic/soundEngine';

export function useAudio() {
  const [enabled, setEnabled] = useState(() => soundEngine.isEnabled());

  useEffect(() => {
    soundEngine.setEnabled(enabled);
  }, [enabled]);

  const toggleSound = useCallback(() => {
    setEnabled((prev) => !prev);
  }, []);

  const playPlaceX = useCallback(() => soundEngine.playPlaceX(), []);
  const playPlaceO = useCallback(() => soundEngine.playPlaceO(), []);
  const playWin = useCallback(() => soundEngine.playWin(), []);
  const playDraw = useCallback(() => soundEngine.playDraw(), []);
  const playClick = useCallback(() => soundEngine.playClick(), []);
  const playReset = useCallback(() => soundEngine.playReset(), []);

  return {
    enabled,
    toggleSound,
    playPlaceX,
    playPlaceO,
    playWin,
    playDraw,
    playClick,
    playReset,
  };
}
