// Complete Audio Removal: All sound features disabled per project requirements.
class DummySoundManager {
  init() {}
  isSoundEnabled() { return false; }
  setSound(_enabled: boolean) {}
  toggleSound() { return false; }
  playHoverTick() {}
  playClick() {}
  playWhoosh() {}
  playPop() {}
  subscribe(_cb: any) { return () => {}; }
}

export const audio = new DummySoundManager();
