class SoundManager {
  constructor() {
    this.context = null;
    this.timer = null;
    this.voiceTimer = null;
    this.isRinging = false;
  }


  // =========================
  // INICIALIZAR ÁUDIO
  // =========================
  async init() {
    if (!this.context) {
      this.context = new AudioContext();
    }

    if (this.context.state === "suspended") {
      await this.context.resume();
    }
  }

  // =========================
  // TOCAR UM TOM
  // =========================
  async playTone({
    frequency = 800,
    duration = 0.15,
    volume = 0.15,
  } = {}) {
    await this.init();

    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(
      frequency,
      this.context.currentTime
    );

    gain.gain.setValueAtTime(
      0.001,
      this.context.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
      volume,
      this.context.currentTime + 0.01
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      this.context.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(this.context.destination);

    oscillator.start();

    oscillator.stop(
      this.context.currentTime + duration
    );
  }

  

  // =========================
  // TOQUE DE CHAMADA
  // =========================
async playCallSound() {
  if (!this.isRinging) return;

  // Primeiro toque
  await this.playTone({
    frequency: 440,
    duration: 0.4,
    volume: 0.14,
  });

  if (!this.isRinging) return;

  await this.playTone({
    frequency: 480,
    duration: 0.4,
    volume: 0.14,
  });

  if (!this.isRinging) return;

  // Pausa entre os toques
  await new Promise((resolve) => setTimeout(resolve, 200));

  if (!this.isRinging) return;

  // Segundo toque
  await this.playTone({
    frequency: 440,
    duration: 0.4,
    volume: 0.14,
  });

  if (!this.isRinging) return;

  await this.playTone({
    frequency: 480,
    duration: 0.4,
    volume: 0.14,
  });

  if (!this.isRinging) return;

  // Pausa maior antes de repetir
  await new Promise((resolve) => setTimeout(resolve, 1200));
}

    /*setTimeout(() => {
      if (!this.isRinging) return;

      this.playTone({
        /*frequency: 660,
        duration: 0.12,
        volume: 0.18,*/

           /* frequency: 480,
            duration: 0.4,
            volume: 0.18,*/
      /*});*/
    /*}, 140);}*/
  

  // =========================
  // VOZ
  // PORTUGUÊS DE PORTUGAL
  // =========================
  speak(text) {
    return new Promise((resolve) => {
      speechSynthesis.cancel();

      const utterance =
        new SpeechSynthesisUtterance(text);

      utterance.lang = "pt-PT";

      // Velocidade
      utterance.rate = 1.3;

      // Tom
      utterance.pitch = 0.95;

      // Volume
      utterance.volume = 1;

      const voices =
        speechSynthesis.getVoices();

      const portugalVoice = voices.find(
        voice => voice.lang === "pt-PT"
      );

      if (portugalVoice) {
        utterance.voice = portugalVoice;
      }

      utterance.onend = resolve;
      utterance.onerror = resolve;

      speechSynthesis.speak(utterance);
    });
  }

  // =========================
  // ALERTA DE NOVO PEDIDO
  // TOQUE + VOZ
  // =========================
  async startOrderAlert(message) {
    // Evita iniciar duas vezes
    if (this.isRinging) return;

    this.isRinging = true;

    await this.init();

    const alert = async () => {
      if (!this.isRinging) return;

      // 🔔 TOQUE
      await this.playCallSound();

      // Pequena pausa antes da voz
      await new Promise(resolve =>
        setTimeout(resolve, 300)
      );

      if (!this.isRinging) return;

      // 🗣️ VOZ
      await this.speak(message);

      if (!this.isRinging) return;

      // Espera 2 segundos
      // antes de repetir
      this.timer = setTimeout(
        alert,
        1000
      );
    };

    alert();
  }

  // =========================
  // PARAR ALERTA
  // =========================
  stopOrderAlert() {
    this.isRinging = false;

    // Cancela próximo ciclo
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    // Cancela voz
    speechSynthesis.cancel();
  }

  // =========================
  // DESTRUIR
  // =========================
  destroy() {
    this.stopOrderAlert();

    if (this.context) {
      this.context.close();
      this.context = null;
    }
  }
}

export const soundManager =
  new SoundManager();


