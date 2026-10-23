import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.codeminerals.agency',
  appName: 'Code Minerals',
  webDir: 'public',
  server: {
    // Live URL mode: The app loads the production Next.js instance seamlessly
    url: process.env.CAPACITOR_SERVER_URL || 'https://www.codeminerals.com',
    cleartext: true,
    androidScheme: 'https',
  },
};

export default config;
