import { ref, computed } from "vue";

export const useTimer = () => {
  // 1. State (Data)
  const defaultTime = 25 * 60; // 25 menit dalam detik
  const timeLeft = ref(defaultTime);
  const isRunning = ref(false);
  let timerInterval: any = null;

  // 2. Computed untuk format waktu (Contoh: 1500 detik -> "25:00")
  const formattedTime = computed(() => {
    const minutes = Math.floor(timeLeft.value / 60);
    const seconds = timeLeft.value % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  });

  // 3. Fungsi Logika (Actions)
  const startTimer = () => {
    if (isRunning.value) return;
    isRunning.value = true;

    timerInterval = setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value--;
      } else {
        pauseTimer();
        // Nanti kita bisa pasang audio alarm di sini saat waktu habis
        alert("Waktu fokus selesai! Istirahat dulu yuk.");
      }
    }, 1000);
  };

  const pauseTimer = () => {
    isRunning.value = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  };

  const resetTimer = () => {
    pauseTimer();
    timeLeft.value = defaultTime;
  };

  // 4. Return semua state & fungsi agar bisa dipakai di komponen luar
  return {
    timeLeft,
    isRunning,
    formattedTime,
    startTimer,
    pauseTimer,
    resetTimer,
  };
};

const stopTimer = () => {};
