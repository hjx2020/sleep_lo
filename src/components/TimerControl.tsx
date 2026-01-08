import React, { useState } from 'react';
import styles from './TimerControl.module.css';
import { useLanguage } from '../i18n';

interface TimerControlProps {
    onSetDuration: (minutes: number | null) => void;
    selectedDuration: number | null; // null for infinity
    timeLeft: number | null;
    isActive: boolean;
    formatTime: (s: number) => string;
}

export const TimerControl: React.FC<TimerControlProps> = ({
    onSetDuration,
    selectedDuration,
    timeLeft,
    isActive,
    formatTime
}) => {
    const { t } = useLanguage();
    const [showCustom, setShowCustom] = useState(false);
    const [customVal, setCustomVal] = useState('');

    const handleCustomSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const val = parseInt(customVal);
        if (!isNaN(val) && val > 0) {
            onSetDuration(val);
            setShowCustom(false);
        }
    };

    const PRESETS = [15, 30, 45, 60];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span>{t('sleepTimer')}</span>
                {isActive && timeLeft !== null && (
                    <span className={styles.countdown}>{formatTime(timeLeft)}</span>
                )}
            </div>

            <div className={styles.grid}>
                {PRESETS.map(min => (
                    <button
                        key={min}
                        className={`${styles.button} ${selectedDuration === min ? styles.active : ''}`}
                        onClick={() => onSetDuration(min)}
                    >
                        {min}m
                    </button>
                ))}

                <button
                    className={`${styles.button} ${selectedDuration === null ? styles.active : ''}`}
                    onClick={() => onSetDuration(null)}
                >
                    ∞
                </button>

                <button
                    className={`${styles.button} ${showCustom ? styles.active : ''}`}
                    onClick={() => setShowCustom(!showCustom)}
                >
                    {t('custom')}
                </button>
            </div>

            {showCustom && (
                <form onSubmit={handleCustomSubmit} className={styles.customForm}>
                    <input
                        type="number"
                        min="1"
                        max="999"
                        placeholder={t('minutesPlaceholder')}
                        value={customVal}
                        onChange={(e) => setCustomVal(e.target.value)}
                        className={styles.input}
                        autoFocus
                    />
                    <button type="submit" className={styles.submitBtn}>{t('set')}</button>
                </form>
            )}
        </div>
    );
};
