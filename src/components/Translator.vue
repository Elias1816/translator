<template>
  <ion-page>
    <ion-header translucent>
      <ion-toolbar color="dark">
        <ion-title>Übersetzen</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="translator-container">

      <!-- Eingabesprache -->
      <div class="lang-section">
        <div class="lang-header">
          <ion-select v-model="sourceLang" interface="popover" class="lang-select">
            <ion-select-option v-for="lang in supportedLanguages" :key="lang.code" :value="lang.code">
              {{ lang.name }}
            </ion-select-option>
          </ion-select>
          <ion-icon name="mic-outline" size="large" class="mic-icon"></ion-icon>
        </div>
        <ion-textarea
          type="text"
          placeholder="Text eingeben"
          v-model="inputText"
          auto-grow
          class="lang-textarea"
        />
      </div>

      <!-- Übersetzen Button zwischen den Feldern -->
      <div class="translate-btn-row">
        <ion-button color="primary" class="btn" @click="handleTranslate">
          Übersetzen
        </ion-button>
      </div>

      <!-- Ausgabesprache -->
      <div class="lang-section">
        <div class="lang-header">
          <ion-select v-model="targetLang" interface="popover" class="lang-select">
            <ion-select-option v-for="lang in supportedLanguages" :key="lang.code" :value="lang.code">
              {{ lang.name }}
            </ion-select-option>
          </ion-select>
          <ion-icon name="mic-outline" size="large" class="mic-icon"></ion-icon>
        </div>
        <div class="lang-textarea output-area">
          <p v-if="translatedText">{{ translatedText }}</p>
        </div>
      </div>

      <!-- Weitere Buttons unter dem Ausgabefeld -->
      <div class="button-row">
        <ion-button color="primary" class="btn" @click="swapLanguages">
          Sprachen tauschen
        </ion-button>
        <ion-button color="primary" class="btn" @click="handleCopy">
          Kopieren
        </ion-button>
        <ion-button color="primary" class="btn" @click="handleSpeak">
          Vorlesen
        </ion-button>
      </div>

      <!-- Toast -->
      <ion-toast
        :is-open="showToast"
        message="Text in Zwischenablage kopiert"
        duration="2000"
        @didDismiss="showToast = false"
      />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonSelect, IonSelectOption, IonTextarea, IonButton, IonIcon, IonToast, loadingController
} from '@ionic/vue'
import { ref } from 'vue'
import { supportedLanguages } from '../logic/languages'
import { translateText } from '../logic/translation'
import { speak } from '../logic/speech'
import { copyText } from '../logic/clipboard'

const inputText = ref('')
const translatedText = ref('')
const sourceLang = ref('de')
const targetLang = ref('en')
const showToast = ref(false)

const handleTranslate = async () => {
  if (!inputText.value.trim()) return
  const loading = await loadingController.create({
    message: 'Übersetze...',
    spinner: 'crescent'
  })
  await loading.present()
  try {
    translatedText.value = await translateText(inputText.value, sourceLang.value, targetLang.value)
  } catch (err) {
    console.error('Übersetzungsfehler:', err)
    translatedText.value = `[Fehler: ${err instanceof Error ? err.message : err}]`
  } finally {
    await loading.dismiss()
  }
}

const handleSpeak = () => {
  if (!translatedText.value) return
  speak(translatedText.value, targetLang.value)
}

const handleCopy = async () => {
  if (!translatedText.value) return
  await copyText(translatedText.value)
  showToast.value = true
}

const swapLanguages = () => {
  [sourceLang.value, targetLang.value] = [targetLang.value, sourceLang.value]
  if (translatedText.value) {
    inputText.value = translatedText.value
    translatedText.value = ''
  }
}
</script>

<style scoped>
.translator-container {
  --background: #000;
  color: white;
  padding: 16px;
}

.lang-section {
  background-color: #1e1e1e;
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 16px;
  margin-top: 16px;
}

.lang-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.lang-select {
  color: white;
  flex: 1;
}

.mic-icon {
  color: #00bfff;
  margin-left: 8px;
}

.lang-textarea {
  background-color: transparent;
  color: white;
  font-size: 1.2rem;
  border: none !important;
  box-shadow: none !important;
  margin-top: 8px;
}

.output-area {
  min-height: 60px;
  color: #00bfff;
  font-weight: bold;
}

.swap-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 12px 0;
  color: #00bfff;
  cursor: pointer;
}

.translate-btn-row {
  display: flex;
  justify-content: center;
  margin: 16px 0 0 0;
}
.button-row {
  display: flex;
  gap: 8px;
  margin-top: 16px;
  justify-content: center;
}
.btn {
  font-weight: bold;
  flex: 1 1 0;
  min-width: 0;
}
</style>
