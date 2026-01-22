import React, { useEffect, useRef } from 'react';

const AmbientSound = ({ currentPage, isMuted }) => {
    const audioRef = useRef(null);
    const fadeRef = useRef(null);

    // Audio tracks for different sections
    const getTrack = (page) => {
        if (page < 4) return 'https://assets.mixkit.co/active_storage/sfx/619/619-preview.mp3'; // Gentle welcome
        if (page < 10) return 'https://assets.mixkit.co/active_storage/sfx/123/123-preview.mp3'; // Tech/Space hum
        return 'https://assets.mixkit.co/active_storage/sfx/2145/2145-preview.mp3'; // Science lab ambience
    };

    const currentTrack = getTrack(currentPage);

    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio(currentTrack);
            audioRef.current.loop = true;
            audioRef.current.volume = 0;
        }

        const audio = audioRef.current;

        if (!isMuted) {
            if (audio.src !== currentTrack) {
                // Crossfade logic
                let vol = audio.volume;
                const fadeOut = setInterval(() => {
                    if (vol > 0.05) {
                        vol -= 0.05;
                        audio.volume = vol;
                    } else {
                        clearInterval(fadeOut);
                        audio.src = currentTrack;
                        audio.play().catch(() => { });
                        const fadeIn = setInterval(() => {
                            if (vol < 0.2) {
                                vol += 0.02;
                                audio.volume = vol;
                            } else {
                                clearInterval(fadeIn);
                            }
                        }, 50);
                    }
                }, 50);
            } else {
                audio.play().catch(() => { });
                audio.volume = 0.2;
            }
        } else {
            audio.pause();
        }

        return () => {
            if (fadeRef.current) clearInterval(fadeRef.current);
        };
    }, [currentTrack, isMuted]);

    return null; // Side-effect only component
};

export default AmbientSound;
