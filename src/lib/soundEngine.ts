// Pure Web Audio API tactile soundscape for Finance Hero Trading Practice Lab.
// Zero external audio files required; lazily initializes AudioContext on user gesture.

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sharedCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  freq: number,
  durationSec: number,
  delaySec: number,
  peakGain: number,
  type: OscillatorType = "sine"
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/** Crisp two-note institutional bell when a Buy or Sell order is submitted/filled. */
export function playOrderChime(side: "BUY" | "SELL", enabled: boolean) {
  if (!enabled) return;
  if (side === "BUY") {
    playTone(523.25, 0.16, 0, 0.06, "triangle"); // C5
    playTone(659.25, 0.24, 0.07, 0.06, "sine"); // E5
  } else {
    playTone(493.88, 0.16, 0, 0.055, "triangle"); // B4
    playTone(392.0, 0.24, 0.07, 0.055, "sine"); // G4
  }
}

/** Ultra-soft tick cue when 5s live price updates up or down. */
export function playTickCue(direction: "up" | "down", enabled: boolean) {
  if (!enabled) return;
  playTone(direction === "up" ? 880 : 622.25, 0.045, 0, 0.018, "sine");
}

/** Calm low alert when a trade closes with a risk-discipline warning. */
export function playRiskAlert(enabled: boolean) {
  if (!enabled) return;
  playTone(329.63, 0.18, 0, 0.05, "sine"); // E4
  playTone(261.63, 0.28, 0.1, 0.05, "sine"); // C4
}

/** Warm rising major-9th arpeggio for disciplined wins, mission clears, and rank-ups. */
export function playCelebrationChord(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]; // C5 E5 G5 B5 D6
  notes.forEach((freq, idx) => {
    playTone(freq, 0.45, idx * 0.065, 0.065, idx === 0 ? "triangle" : "sine");
  });
}
