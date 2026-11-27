// Complete Audio Removal: All sound effects disabled
export const soundFx = {
  playHover: (_vol?: number) => {},
  playClick: (_vol?: number) => {},
  playWhoosh: (_vol?: number) => {},
  playSmoothWhoosh: (_vol?: number) => {},
  playSwoosh: (_vol?: number) => {},
  playSoftHaptic: (_vol?: number) => {},
  playSuccess: (_vol?: number) => {},
  playHapticTick: (_vol?: number) => {},
  playPop: (_freq?: number, _vol?: number) => {},
  getMuted: () => true,
  setMuted: (_m: boolean) => {},
  toggleMute: () => true,
  subscribe: (_cb: (muted?: any) => void) => () => {},
};
