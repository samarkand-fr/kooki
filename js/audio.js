class SoundManager {
    constructor() {
        this.synth = window.speechSynthesis;
        this.AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new this.AudioContext();
        this.voices = [];

        // Wait for voices to load
        if (this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = () => this.loadVoices();
        } else {
            this.loadVoices();
        }
    }

    loadVoices() {
        this.voices = this.synth.getVoices();
    }

    speak(text, interrupt = true) {
        if (!this.synth) return;

        // Cancel previous speech directly if interrupt is requested
        if (interrupt) {
            this.synth.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(text);

        // CRITICAL: Explicitly set the language to English (US) to prevent OS default fallback
        utterance.lang = 'en-US';

        // Robust Voice Selection Strategy
        let selectedVoice = null;

        // 1. Priority: Known good female voices (Mac/Chrome/Win)
        const preferredNames = [
            "Samantha",           // Mac (Female)
            "Google US English",  // Chrome (Female)
            "Microsoft Zira",     // Windows (Female)
            "Victoria"            // Mac (Female)
        ];

        selectedVoice = this.voices.find(voice =>
            preferredNames.some(name => voice.name.includes(name))
        );

        // 2. Fallback: Any 'en-US' voice
        if (!selectedVoice) {
            selectedVoice = this.voices.find(voice => voice.lang === 'en-US');
        }

        // 3. Fallback: Any English voice (en-GB, etc.)
        if (!selectedVoice) {
            selectedVoice = this.voices.find(voice => voice.lang.startsWith('en'));
        }

        // Apply the selected voice if found
        if (selectedVoice) {
            utterance.voice = selectedVoice;
            // console.log("Voice selected:", selectedVoice.name);
        } else {
            // console.warn("No English voice found. Using system default logic but forcing en-US lang.");
        }

        // Adjust pitch and rate for a friendlier, child-like tone
        utterance.pitch = 1.1; // Slightly higher
        utterance.rate = 0.9;  // Slightly slower for clarity

        this.synth.speak(utterance);
    }

    playTone(type) {
        // Resume context if suspended (browser policy)
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }

        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        if (type === 'correct') {
            // Ding: Higher pitch, clearer tone
            osc.type = 'sine';
            // Jump from C6 to C7 for a bright 'Ping'
            osc.frequency.setValueAtTime(1046.50, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1200.0, this.ctx.currentTime + 0.1);

            // Louder volume
            gainNode.gain.setValueAtTime(0.3, this.ctx.currentTime); // Start slightly lower to avoid click
            gainNode.gain.linearRampToValueAtTime(0.8, this.ctx.currentTime + 0.05); // Attack
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.6); // Long decay

            osc.start();
            osc.stop(this.ctx.currentTime + 0.6);

            // Add a second harmonic for richness (chime effect)
            const osc2 = this.ctx.createOscillator();
            const gain2 = this.ctx.createGain();
            osc2.type = 'sine';
            osc2.connect(gain2);
            gain2.connect(this.ctx.destination);
            osc2.frequency.setValueAtTime(1567.98, this.ctx.currentTime); // G6 (Perfect 5th above)

            gain2.gain.setValueAtTime(0.3, this.ctx.currentTime);
            gain2.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.5);

            osc2.start();
            osc2.stop(this.ctx.currentTime + 0.5);

            // Add a little shimmer
            setTimeout(() => {
                const osc2 = this.ctx.createOscillator();
                const gain2 = this.ctx.createGain();
                osc2.type = 'triangle';
                osc2.connect(gain2);
                gain2.connect(this.ctx.destination);
                osc2.frequency.setValueAtTime(1046.5, this.ctx.currentTime); // C6
                gain2.gain.setValueAtTime(0.1, this.ctx.currentTime);
                gain2.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.2);
                osc2.start();
                osc2.stop(this.ctx.currentTime + 0.2);
            }, 50);

        } else if (type === 'incorrect') {
            // Bonk: Low Sawtooth
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, this.ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 0.2);
            gainNode.gain.setValueAtTime(0.5, this.ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.3);
        } else if (type === 'pop') {
            // Pop: Short blip
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, this.ctx.currentTime);
            gainNode.gain.setValueAtTime(0.1, this.ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.1);
        }
    }
}

// Global instance
const soundManager = new SoundManager();
