import { useRef, useState, useEffect } from 'react';
import { createWhiteNoise, createPinkNoise, createBrownNoise } from '../utils/audioUtils';

// Base noises (Generated)
export type BaseNoiseType = 'white' | 'pink' | 'brown';
// Environment noises (Files)
export type EnvNoiseType = 'rain' | 'wind' | 'fire' | 'cafe' | 'bird';

export type NoiseType = BaseNoiseType | EnvNoiseType;

const BASE_NOISES: BaseNoiseType[] = ['white', 'pink', 'brown'];
const ENV_NOISES: EnvNoiseType[] = ['rain', 'wind', 'fire', 'cafe', 'bird'];

// Used to import paths, now using static public paths to avoid build hashing/fetch issues
// import rainPath from '../assets/sounds/rain.wav';
// ...

const ENV_PATHS: Record<EnvNoiseType, string> = {
    rain: 'sounds/rain.wav',
    wind: 'sounds/wind.wav',
    fire: 'sounds/fire.wav',
    cafe: 'sounds/cafe.wav',
    bird: 'sounds/bird.wav',
};

// Volume boost multipliers for environment sounds
const ENV_GAIN_BOOST: Record<EnvNoiseType, number> = {
    rain: 2.5,
    wind: 2.5,
    fire: 3.0,
    cafe: 1.0,
    bird: 1.5,
};

export const useAudioEngine = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    // Volume state for UI reflection
    const [volumes, setVolumes] = useState<Record<NoiseType, number>>({
        white: 0, pink: 0.5, brown: 0,
        rain: 0, wind: 0, fire: 0, cafe: 0, bird: 0
    });

    const audioCtxRef = useRef<AudioContext | null>(null);
    const masterGainRef = useRef<GainNode | null>(null);

    // Buffers cache
    const buffersRef = useRef<Record<EnvNoiseType, AudioBuffer | null>>({
        rain: null, wind: null, fire: null, cafe: null, bird: null
    });

    // Active Source Nodes
    const activeSourcesRef = useRef<Record<NoiseType, { source: AudioBufferSourceNode | null, gain: GainNode | null }>>({
        white: { source: null, gain: null },
        pink: { source: null, gain: null },
        brown: { source: null, gain: null },
        rain: { source: null, gain: null },
        wind: { source: null, gain: null },
        fire: { source: null, gain: null },
        cafe: { source: null, gain: null },
        bird: { source: null, gain: null }
    });

    // Loading State
    const [isLoading, setIsLoading] = useState(true);

    const initAudio = () => {
        if (!audioCtxRef.current) {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            audioCtxRef.current = new AudioContextClass();

            // Master gain
            masterGainRef.current = audioCtxRef.current.createGain();
            masterGainRef.current.gain.value = 1.0;
            masterGainRef.current.connect(audioCtxRef.current.destination);
        }

        if (audioCtxRef.current.state === 'suspended') {
            audioCtxRef.current.resume();
        }
    };

    // Load all environment buffers on mount
    useEffect(() => {
        const loadBuffers = async () => {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            const ctx = new AudioContextClass();

            const loadFile = (url: string): Promise<AudioBuffer> => {
                return new Promise((resolve, reject) => {
                    const xhr = new XMLHttpRequest();
                    xhr.open('GET', url, true);
                    xhr.responseType = 'arraybuffer';

                    xhr.onload = () => {
                        if (xhr.status === 200 || xhr.status === 0) {
                            // status 0 is valid for local files in some WebViews
                            ctx.decodeAudioData(xhr.response)
                                .then(resolve)
                                .catch(err => {
                                    console.error(`Decode failed for ${url}:`, err);
                                    reject(err);
                                });
                        } else {
                            console.error(`XHR failed for ${url} with status ${xhr.status}`);
                            reject(new Error(`XHR error! status: ${xhr.status}`));
                        }
                    };

                    xhr.onerror = () => {
                        console.error(`XHR network error for ${url}`);
                        reject(new Error('Network error'));
                    };

                    xhr.send();
                });
            };

            const loadAll = async () => {
                const results: Partial<Record<EnvNoiseType, AudioBuffer>> = {};

                // Load sequentially to prevent resource exhaustion/crash on mobile
                // individual try-catch ensures one failure doesn't break everything
                try { results.rain = await loadFile(ENV_PATHS.rain); } catch (e) { console.error('Failed rain', e); }
                try { results.wind = await loadFile(ENV_PATHS.wind); } catch (e) { console.error('Failed wind', e); }
                try { results.fire = await loadFile(ENV_PATHS.fire); } catch (e) { console.error('Failed fire', e); }
                try { results.cafe = await loadFile(ENV_PATHS.cafe); } catch (e) { console.error('Failed cafe', e); }
                try { results.bird = await loadFile(ENV_PATHS.bird); } catch (e) { console.error('Failed bird', e); }

                return results as Record<EnvNoiseType, AudioBuffer>;
            };

            try {
                buffersRef.current = await loadAll();
                setIsLoading(false);

                if (!audioCtxRef.current) {
                    audioCtxRef.current = ctx;
                    masterGainRef.current = ctx.createGain();
                    masterGainRef.current.gain.value = 1.0;
                    masterGainRef.current.connect(ctx.destination);
                } else {
                    ctx.close();
                }

            } catch (err) {
                console.error("Failed to load audio assets", err);
                setIsLoading(false);
            }
        };

        loadBuffers();
    }, []);

    const startNoise = (type: NoiseType) => {
        if (!audioCtxRef.current || !masterGainRef.current) return;

        // Stop existing
        stopNoise(type);

        const gainNode = audioCtxRef.current.createGain();

        // Apply volume with boost for environment sounds
        let gainValue = volumes[type];
        if (ENV_NOISES.includes(type as EnvNoiseType)) {
            gainValue *= ENV_GAIN_BOOST[type as EnvNoiseType];
        }
        gainNode.gain.value = gainValue;
        gainNode.connect(masterGainRef.current);

        let buffer: AudioBuffer | null = null;

        if (BASE_NOISES.includes(type as BaseNoiseType)) {
            switch (type) {
                case 'white': buffer = createWhiteNoise(audioCtxRef.current); break;
                case 'pink': buffer = createPinkNoise(audioCtxRef.current); break;
                case 'brown': buffer = createBrownNoise(audioCtxRef.current); break;
            }
        } else {
            buffer = buffersRef.current[type as EnvNoiseType];
        }

        if (buffer) {
            const source = audioCtxRef.current.createBufferSource();
            source.buffer = buffer;
            source.loop = true;
            source.connect(gainNode);
            source.start();
            activeSourcesRef.current[type] = { source, gain: gainNode };
        }
    };

    const stopNoise = (type: NoiseType) => {
        const node = activeSourcesRef.current[type];
        if (node.source) {
            try {
                node.source.stop();
                node.source.disconnect();
            } catch (e) { /* ignore */ }
            node.source = null;
        }
        if (node.gain) {
            node.gain.disconnect();
            node.gain = null;
        }
    };

    const togglePlay = () => {
        if (isLoading) return;

        if (isPlaying) {
            [...BASE_NOISES, ...ENV_NOISES].forEach(stopNoise);
            setIsPlaying(false);
        } else {
            initAudio();
            [...BASE_NOISES, ...ENV_NOISES].forEach(type => {
                if (volumes[type] > 0) {
                    startNoise(type);
                }
            });
            setIsPlaying(true);
        }
    };

    const updateVolume = (type: NoiseType, val: number) => {
        setVolumes(prev => ({ ...prev, [type]: val }));

        if (!isPlaying) return;

        const node = activeSourcesRef.current[type];

        if (val > 0 && !node.source) {
            startNoise(type);
        } else if (val === 0 && node.source) {
            stopNoise(type);
        } else if (node.gain) {
            const currentTime = audioCtxRef.current?.currentTime || 0;
            // Apply boost for environment sounds
            let targetVal = val;
            if (ENV_NOISES.includes(type as EnvNoiseType)) {
                targetVal *= ENV_GAIN_BOOST[type as EnvNoiseType];
            }
            node.gain.gain.setTargetAtTime(targetVal, currentTime, 0.1);
        }
    };

    const stopWithFade = (durationSec: number = 5) => {
        if (!audioCtxRef.current || !masterGainRef.current) {
            togglePlay();
            return;
        }

        const ctx = audioCtxRef.current;
        const masterGain = masterGainRef.current;
        const currentTime = ctx.currentTime;

        // Cancel any scheduled changes
        masterGain.gain.cancelScheduledValues(currentTime);

        // Set current value to prevent pops
        masterGain.gain.setValueAtTime(masterGain.gain.value, currentTime);

        // Linear ramp to 0
        masterGain.gain.linearRampToValueAtTime(0, currentTime + durationSec);

        // Stop playback after fade
        setTimeout(() => {
            // Check if we are still playing (user might have restarted)
            // But since this is a closure, we should rely on refs if possible or just force stop
            // Ideally we need to check if the intent is still to stop.
            // For now, simple implementation:

            [...BASE_NOISES, ...ENV_NOISES].forEach(stopNoise);
            setIsPlaying(false);

            // Reset gain for next time (in next event loop tick or after state update)
            if (masterGainRef.current) {
                masterGainRef.current.gain.cancelScheduledValues(0);
                masterGainRef.current.gain.value = 1.0;
            }
        }, durationSec * 1000);
    };

    return {
        isPlaying,
        togglePlay,
        volumes,
        updateVolume,
        isLoading,
        stopWithFade
    };
};
