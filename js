// Mikrofon donanımının gerçekten ses alıp almadığını ölçen kısa test
async function checkMicLevel() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = audioCtx.createMediaStreamSource(stream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    let peak = 0;
    const start = Date.now();
    const timer = setInterval(() => {
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      if (avg > peak) peak = avg;
      if (Date.now() - start > 2500) {
        clearInterval(timer);
        stream.getTracks().forEach(t => t.stop());
        audioCtx.close();
        transcriptEl.textContent = peak > 4
          ? `Mikrofon ses alıyor (tepe: ${Math.round(peak)}), ama tarayıcı metne çevirmiyor.`
          : "Mikrofon izni açık ama ses sinyali gelmiyor (giriş aygıtını kontrol et).";
      }
    }, 100);
  } catch (e) {
    transcriptEl.textContent = `Mikrofon erişim hatası: ${e.name}`;
  }
}
