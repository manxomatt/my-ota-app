import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'OTA Prototype',
  webDir: 'dist',
  // bundledWebRuntime: false,
  plugins: {
    CapacitorUpdater: {
      autoUpdate: false, // Kita akan kontrol manual lewat kode agar lebih "pintar"
    },
  },
};

export default config;
