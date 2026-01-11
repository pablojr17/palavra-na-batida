import { Audio } from 'expo-av';

class AudioService {
  private sound: Audio.Sound | null = null;
  private isLoaded = false;

  async init() {
    if (this.isLoaded) return;

    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      shouldDuckAndroid: false,
    });

    const { sound } = await Audio.Sound.createAsync(
      require('../../../assets/sounds/sound.mp3'),
      {
        isLooping: true,
        volume: 1.0,
      }
    );

    this.sound = sound;
    this.isLoaded = true;
  }

  async play() {
    if (!this.sound) return;
    const status = await this.sound.getStatusAsync();

    if (status.isLoaded && !status.isPlaying) {
      await this.sound.playAsync();
    }
  }

  async stop() {
    await this.sound?.stopAsync();
  }
}

export default new AudioService();
