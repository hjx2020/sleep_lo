import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sleeplo.app',
  appName: 'Sleep Lo',
  webDir: 'dist',
  ios: {
    // Allow content to extend under status bar / Dynamic Island
    // The web content will handle safe areas via CSS
    contentInset: 'always',
    allowsLinkPreview: false,
  },
  server: {
    // Ensure proper handling of local resources
    androidScheme: 'https'
  }
};

export default config;
