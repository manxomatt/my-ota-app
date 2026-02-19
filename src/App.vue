<template>
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue';

import { onMounted } from 'vue';
import pkg from '../package.json';
import updaterPkg from '@capgo/capacitor-updater/package.json';
import { App } from '@capacitor/app';
import { CapacitorUpdater } from '@capgo/capacitor-updater';

// Fungsi utama untuk mengecek dan mengunduh update
const performOTAUpdate = async () => {
  try {
    console.log('Memeriksa update OTA...');

    // 1. Panggil API Server Anda sendiri dengan handling error dan status
    let updateData: { version?: string; url?: string } | null = null;
    let otaUrl = 'https://pointhub-s3.s3.ap-southeast-1.amazonaws.com/ota-version.json';
    try {
      const response = await fetch(otaUrl, { cache: 'no-store' });
      // await fetch('/api/ota');
      
      if (!response.ok) {
        const text = await response.text().catch(() => null);
        console.error('Fetch gagal. Status:', response.status, response.statusText, 'Body:', text);
        return;
      }
      const text = await response.text().catch(() => null);
      if (!text) {
        console.error('Response kosong saat memanggil API OTA.');
        return;
      }
      try {
        updateData = JSON.parse(text);
      } catch (parseErr) {
        
        console.error('Gagal menguraikan JSON dari response:', parseErr);
        console.error('Response body:', text);
        return;
      }
      console.log('Data versi dari server:', updateData);
    } catch (err: unknown) {
      console.error('Gagal memanggil API server:', err);
      try {
        console.error('Error message:', (err as any)?.message ?? null);
        console.error('Error stack:', (err as any)?.stack ?? null);
        console.error('Stringified error:', JSON.stringify(err));
      } catch (sErr) {
        console.error('Gagal meng-serialize error object:', sErr);
      }
      try {
        console.log('Navigator online:', typeof navigator !== 'undefined' ? navigator.onLine : 'unknown');
      } catch (_) {
        /* ignore */
      }
      console.log('Fetch URL:', 'https://pointhub-s3.s3.ap-southeast-1.amazonaws.com/ota-version.json');
      return;
    }

    // 2. Cek versi saat ini (jika sama -> tidak perlu update)
    if (!updateData || !updateData.version) {
      console.log('Tidak ada data versi dari server.');
      return;
    }

    console.log('Versi terbaru dari server:', updateData.version);
    if (updateData.version === pkg.version) {
      console.log('Versi sama, tidak perlu melakukan OTA update.');
      return;
    }

    // Jika versi berbeda, lakukan download dan terapkan update
    if (!updateData.url) {
      console.error('Tidak ada URL paket update di response.');
      return;
    }
    const bundle = await CapacitorUpdater.download({
      url: updateData.url,
      version: updateData.version,
    });

    // Terapkan update (akan me-reload aplikasi ke versi baru)
    await CapacitorUpdater.set(bundle);
    console.log('Update berhasil diterapkan!');
  } catch (error) {
    // Error biasanya terjadi jika tidak ada internet atau URL file zip salah
    console.error('Gagal melakukan OTA update:', error);
  }
};

onMounted(() => {
  console.log('App version:', pkg.version);
  console.log('CapacitorUpdater (runtime) version:', (CapacitorUpdater as any)?.version ?? null);
  console.log('CapacitorUpdater (package.json) version:', updaterPkg.version);
  // Jalankan cek update saat aplikasi pertama kali dimuat (Cold Start)
  performOTAUpdate();

  // Jalankan cek update setiap kali aplikasi kembali aktif (Resume dari background)
  App.addListener('appStateChange', ({ isActive }) => {
    if (isActive) {
      performOTAUpdate();
    }
  });
});
</script>



<!-- <template>
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
// import { IonApp, IonRouterOutlet } from '@ionic/vue';


</script> -->


