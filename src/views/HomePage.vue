<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>OTA - TEST PAGE</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="content-center">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">OTA - TEST PAGE</ion-title>
        </ion-toolbar>
      </ion-header>

      <div id="container">
        <h1>Version 1.0.1</h1>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
</script>

<style scoped>
.content-center {
  --padding-top: 0;
  --padding-bottom: 0;
}

#container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  text-align: center;
  padding: 0 16px;
  box-sizing: border-box;
}

#container h1 {
  font-size: 32px;
  margin: 0;
  line-height: 1.1;
}
</style>
