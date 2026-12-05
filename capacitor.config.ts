import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'org.tawtil.karachaybalkar',
  appName: 'Тау Тил — Къарачай-Малкъар',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: {
    backgroundColor: '#0E171D',
    allowMixedContent: true,
  },
};

export default config;
