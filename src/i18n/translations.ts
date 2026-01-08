export type Language = 'en' | 'zh' | 'fr';

export const translations: Record<Language, Record<string, string>> = {
    en: {
        // Header
        appTitle: 'Sleep Lo',
        tagline: 'Your personal sanctuary for sleep & relaxation',
        saveMix: 'Save Mix',
        recallProfile: 'Recall Profile',
        noSavedProfile: 'No saved profile',

        // Sections
        baseNoise: 'Base Noise',
        environment: 'Environment',

        // Noise types
        pinkNoise: 'Pink Noise',
        whiteNoise: 'White Noise',
        brownNoise: 'Brown Noise',
        rain: 'Rain',
        wind: 'Wind',
        fire: 'Fire',
        cafe: 'Cafe',
        bird: 'Bird',

        // Timer
        timer: 'Timer',
        sleepTimer: 'Sleep Timer',
        minutes: 'min',
        infinity: '∞',
        custom: 'Custom',
        minutesPlaceholder: 'Minutes',
        set: 'Set',

        // Controls
        startSleeping: 'Start Sleeping',
        stop: 'Stop',
        subtractMinutes: 'Subtract 5 minutes',
        addMinutes: 'Add 5 minutes',
    },

    zh: {
        // Header
        appTitle: 'Sleep Lo',
        tagline: '您的个人睡眠与放松空间',
        saveMix: '保存混音',
        recallProfile: '加载配置',
        noSavedProfile: '无已保存配置',

        // Sections
        baseNoise: '基础噪音',
        environment: '环境音效',

        // Noise types
        pinkNoise: '粉噪',
        whiteNoise: '白噪',
        brownNoise: '棕噪',
        rain: '雨声',
        wind: '风声',
        fire: '篝火',
        cafe: '咖啡馆',
        bird: '鸟鸣',

        // Timer
        timer: '定时器',
        sleepTimer: '睡眠定时',
        minutes: '分钟',
        infinity: '∞',
        custom: '自定义',
        minutesPlaceholder: '分钟数',
        set: '设置',

        // Controls
        startSleeping: '开始睡眠',
        stop: '停止',
        subtractMinutes: '减少5分钟',
        addMinutes: '增加5分钟',
    },

    fr: {
        // Header
        appTitle: 'Sleep Lo',
        tagline: 'Votre sanctuaire personnel pour le sommeil et la relaxation',
        saveMix: 'Sauvegarder',
        recallProfile: 'Charger Profil',
        noSavedProfile: 'Aucun profil sauvegardé',

        // Sections
        baseNoise: 'Bruit de Base',
        environment: 'Environnement',

        // Noise types
        pinkNoise: 'Bruit Rose',
        whiteNoise: 'Bruit Blanc',
        brownNoise: 'Bruit Brun',
        rain: 'Pluie',
        wind: 'Vent',
        fire: 'Feu',
        cafe: 'Café',
        bird: 'Oiseaux',

        // Timer
        timer: 'Minuterie',
        sleepTimer: 'Minuterie de Sommeil',
        minutes: 'min',
        infinity: '∞',
        custom: 'Personnalisé',
        minutesPlaceholder: 'Minutes',
        set: 'Valider',

        // Controls
        startSleeping: 'Commencer à Dormir',
        stop: 'Arrêter',
        subtractMinutes: 'Retirer 5 minutes',
        addMinutes: 'Ajouter 5 minutes',
    }
};

export const languageNames: Record<Language, string> = {
    en: '🇺🇸 English',
    zh: '🇨🇳 中文',
    fr: '🇫🇷 Français'
};
