import { SpeechSynthesis } from '@capawesome-team/capacitor-speech-synthesis';

let initialized = false;
export const speak = async (text: string, lang: string) => {
  if (!initialized) {
    await SpeechSynthesis.initialize();
    initialized = true;
  }
  await SpeechSynthesis.speak({
    text,
    language: lang,
    rate: 1.0,
    pitch: 1.0,
    volume: 1.0,
  });
};