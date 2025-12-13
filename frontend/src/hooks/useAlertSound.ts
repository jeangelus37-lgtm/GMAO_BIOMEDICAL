import { Howl } from 'howler';
import { useAppStore } from '../state_management/useAppStore';

let player: Howl | null = null;

export function useAlertSound() {
  const enabled = useAppStore(s => s.ui.alertsEnabled);
  if (!player) {
    player = new Howl({ src: ['/sounds/alert.mp3'], volume: 0.5 });
  }
  return {
    play: () => { if (enabled) player?.play(); },
    stop: () => player?.stop()
  };
}
