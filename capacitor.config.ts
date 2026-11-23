import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.miniapp.mobile',
  appName: 'Mini App',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 500,
      launchAutoHide: true,
      backgroundColor: '#f8f5f0',
      androidSplashResourceName: 'splash',
      showSpinner: false,
    },
  },
};

export default config;
