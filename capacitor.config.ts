import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.shiguang.recipeplanner',
  appName: '食光周记',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
