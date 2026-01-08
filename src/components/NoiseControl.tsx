import React from 'react';
import styles from './NoiseControl.module.css';

interface NoiseControlProps {
    label: string;
    volume: number;
    onChange: (val: number) => void;
    color?: string;
    icon?: string;
}

export const NoiseControl: React.FC<NoiseControlProps> = ({ label, volume, onChange, color = '#646cff', icon }) => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.label}>{icon && <span className={styles.icon}>{icon}</span>}{label}</span>
                <span className={styles.value}>{Math.round(volume * 100)}%</span>
            </div>
            <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className={styles.slider}
                style={{ '--accent-color': color } as React.CSSProperties}
            />
        </div>
    );
};
