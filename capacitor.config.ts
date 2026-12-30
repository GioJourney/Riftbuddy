import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Identifica l'app su Android e sul Play Store: dopo la pubblicazione non si può più cambiare.
  appId: 'com.riftbuddy.app',
  appName: 'RiftBuddy',
  webDir: 'dist/RiftBuddy/browser',
  backgroundColor: '#0f1c1a',
  plugins: {
    // Icone chiare nella barra di stato, perché l'app è scura.
    SystemBars: { style: 'DARK', initialViewportFitValueHint: 'cover' },
  },
};

export default config;
