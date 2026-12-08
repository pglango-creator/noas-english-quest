import { TextToSpeech } from '@capacitor-community/text-to-speech';

window.NoaTTS = {
  async speak(text) {
    await TextToSpeech.speak({
      text: String(text || ''),
      lang: 'en-GB',
      rate: 0.78,
      pitch: 1.0,
      volume: 1.0,
      queueStrategy: 0
    });
  },
  async stop() {
    await TextToSpeech.stop();
  }
};
