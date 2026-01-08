import { useState, useEffect, useRef } from 'react';

export const useTimer = (onFinish: () => void) => {
    const [duration, setDuration] = useState<number | null>(null); // null = Infinity
    const [timeLeft, setTimeLeft] = useState<number | null>(null);
    const [isActive, setIsActive] = useState(false);

    const finishRef = useRef(onFinish);
    finishRef.current = onFinish;

    useEffect(() => {
        let interval: any = null;

        if (isActive && timeLeft !== null && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev === null || prev <= 1) {
                        clearInterval(interval);
                        finishRef.current();
                        setIsActive(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else if (timeLeft === 0 && isActive) {
            setIsActive(false);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, timeLeft]);

    const startTimer = (minutes: number | null) => {
        setDuration(minutes);
        if (minutes === null) {
            setTimeLeft(null);
            setIsActive(false); // Infinity doesn't "tick"
        } else {
            setTimeLeft(minutes * 60);
            setIsActive(true);
        }
    };

    const stopTimer = () => {
        setIsActive(false);
        setTimeLeft(null);
    };

    const adjustTimeBy = (seconds: number) => {
        setTimeLeft((prev) => {
            if (prev === null) return null;
            const newTime = prev + seconds;
            return Math.max(60, newTime); // minimum 1 minute
        });
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return {
        timeLeft,
        isActive,
        startTimer,
        stopTimer,
        adjustTimeBy,
        formatTime,
        duration // current setting
    };
};
