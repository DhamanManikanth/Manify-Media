"use client";

// Completely disabled sound hook
export function useSound() {
  return {
    isMuted: true,
    toggleSound: () => true,
    setMuted: () => {},
    playPop: () => {},
    playHover: () => {},
    playClick: () => {},
    playSwoosh: () => {},
    playSuccess: () => {},
  };
}
