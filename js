// setupSpeechRecognition içinde recognition.onstart altına ekle:
clearTimeout(listenTimeout);
listenTimeout = setTimeout(() => {
  if (isListening && !gotFinalResult) {
    recognition.stop();
    transcriptEl.textContent = "Ses algılanmadı (mikrofonu veya tarayıcı iznini kontrol et).";
    showBanner("SES ALINAMADI ⚠️", "warn", 1800);
  }
}, 7000);
