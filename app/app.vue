<template>
  <div class="timer-wrapper">
    <div class="timer-box">
      <h1>Pomodoro Timer</h1>

      <!-- Menampilkan waktu format MM:SS -->
      <div class="time-display">
        {{ formattedTime }}
      </div>

      <!-- Tombol Kontrol -->
      <div class="button-group">
        <button v-if="!isRunning" @click="startTimer" class="btn btn-play">
          Play
        </button>
        <button v-else @click="pauseTimer" class="btn btn-pause">Pause</button>
        <button @click="resetTimer" class="btn btn-reset">Reset</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// 1. State (Data)
const defaultTime = 25 * 60; // 25 menit dalam detik
const timeLeft = ref(defaultTime);
const isRunning = ref(false);
let timerInterval = null;

// 2. Computed untuk format waktu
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
</script>

<style scoped>
/* Membuat background halaman penuh bernuansa gelap */
.timer-wrapper {
  background-color: #1a1a1a;
  color: #ffffff;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
}

/* Kotak utama pembungkus timer */
.timer-box {
  background-color: #242424;
  padding: 40px 60px;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  text-align: center;
}

h1 {
  font-size: 1.8rem;
  margin-bottom: 10px;
  color: #a855f7; /* Warna aksen ungu */
}

/* Angka timer berukuran besar */
.time-display {
  font-size: 5rem;
  font-weight: bold;
  font-variant-numeric: tabular-nums;
  margin: 20px 0;
  letter-spacing: 2px;
}

.button-group {
  display: flex;
  gap: 12px;
  justify-content: center;
}

/* Desain tombol dasar */
.btn {
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-play {
  background-color: #a855f7;
  color: white;
}
.btn-play:hover {
  background-color: #9333ea;
}

.btn-pause {
  background-color: #e11d48;
  color: white;
}
.btn-pause:hover {
  background-color: #be123c;
}

.btn-reset {
  background-color: #4b5563;
  color: white;
}
.btn-reset:hover {
  background-color: #374151;
}
</style>
