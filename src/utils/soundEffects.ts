// Web Audio API Sound Effects Generator for Zoya AI
// Generates sci-fi style chimes, warning signals, and continuous audio feedback.

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
	if (typeof window === 'undefined') return null;
	if (!audioCtx) {
		const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
		if (AudioContextClass) {
			audioCtx = new AudioContextClass();
		}
	}
	return audioCtx;
}

export function playSound(type: 'wake' | 'success' | 'click' | 'thinking' | 'error' | 'shutdown') {
	const ctx = getAudioContext();
	if (!ctx) return;

	// Resume audio context if suspended
	if (ctx.state === 'suspended') {
		ctx.resume();
	}

	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	osc.connect(gain);
	gain.connect(ctx.destination);

	const now = ctx.currentTime;

	switch (type) {
		case 'wake':
			// Futuristic double upward chime
			osc.type = 'sine';
			osc.frequency.setValueAtTime(600, now);
			osc.frequency.exponentialRampToValueAtTime(1200, now + 0.12);
			gain.gain.setValueAtTime(0.01, now);
			gain.gain.linearRampToValueAtTime(0.2, now + 0.05);
			gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
			osc.start(now);
			osc.stop(now + 0.3);

			// Second tone slightly delayed
			setTimeout(() => {
				const osc2 = ctx.createOscillator();
				const gain2 = ctx.createGain();
				osc2.connect(gain2);
				gain2.connect(ctx.destination);
				osc2.type = 'triangle';
				osc2.frequency.setValueAtTime(900, ctx.currentTime);
				osc2.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.15);
				gain2.gain.setValueAtTime(0.01, ctx.currentTime);
				gain2.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.05);
				gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
				osc2.start(ctx.currentTime);
				osc2.stop(ctx.currentTime + 0.3);
			}, 70);
			break;

		case 'success':
			// Satisfying digital lock chime
			osc.type = 'sine';
			osc.frequency.setValueAtTime(880, now);
			osc.frequency.setValueAtTime(1320, now + 0.1);
			gain.gain.setValueAtTime(0.15, now);
			gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
			osc.start(now);
			osc.stop(now + 0.35);
			break;

		case 'click':
			// Quick subtle tactile interface click
			osc.type = 'sine';
			osc.frequency.setValueAtTime(1500, now);
			osc.frequency.exponentialRampToValueAtTime(400, now + 0.04);
			gain.gain.setValueAtTime(0.08, now);
			gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
			osc.start(now);
			osc.stop(now + 0.05);
			break;

		case 'thinking':
			// Deep resonance synth sweep
			osc.type = 'triangle';
			osc.frequency.setValueAtTime(220, now);
			osc.frequency.linearRampToValueAtTime(280, now + 0.4);
			gain.gain.setValueAtTime(0.01, now);
			gain.gain.linearRampToValueAtTime(0.08, now + 0.1);
			gain.gain.linearRampToValueAtTime(0.01, now + 0.35);
			gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
			osc.start(now);
			osc.stop(now + 0.4);
			break;

		case 'error':
			// Error sweep descending buzz
			osc.type = 'sawtooth';
			osc.frequency.setValueAtTime(320, now);
			osc.frequency.linearRampToValueAtTime(120, now + 0.25);
			gain.gain.setValueAtTime(0.1, now);
			gain.gain.linearRampToValueAtTime(0.05, now + 0.1);
			gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
			osc.start(now);
			osc.stop(now + 0.3);
			break;

		case 'shutdown':
			// Powering off analog frequency decline
			osc.type = 'sine';
			osc.frequency.setValueAtTime(500, now);
			osc.frequency.exponentialRampToValueAtTime(50, now + 0.5);
			gain.gain.setValueAtTime(0.15, now);
			gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
			osc.start(now);
			osc.stop(now + 0.5);
			break;
	}
}
