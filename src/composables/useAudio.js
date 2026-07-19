import { ref, readonly } from "vue";

const audio = new Audio();

const initialized = ref(false);
const isPlaying = ref(false);
const currentTime = ref(0);
const duration = ref(0);
const volume = ref(1);

function initialize(src) {
  if (initialized.value) return;

  audio.src = src;
  audio.preload = "auto";
  audio.loop = true;
  audio.volume = volume.value;

  audio.addEventListener("loadedmetadata", () => {
    duration.value = audio.duration;
  });

  audio.addEventListener("timeupdate", () => {
    currentTime.value = audio.currentTime;
  });

  audio.addEventListener("play", () => {
    isPlaying.value = true;
  });

  audio.addEventListener("pause", () => {
    isPlaying.value = false;
  });

  audio.addEventListener("ended", () => {
    isPlaying.value = false;
  });

  initialized.value = true;
}

async function play() {
  try {
    await audio.play();
  } catch (error) {
    console.error("Impossible de lancer la musique :", error);
  }
}

function pause() {
  audio.pause();
}

function stop() {
  audio.pause();
  audio.currentTime = 0;
}

function toggle() {
  if (isPlaying.value) {
    pause();
  } else {
    play();
  }
}

function seek(seconds) {
  audio.currentTime = seconds;
}

function setVolume(value) {
  volume.value = value;
  audio.volume = value;
}

export function useAudio() {
  return {
    initialized: readonly(initialized),

    isPlaying: readonly(isPlaying),

    currentTime: readonly(currentTime),

    duration: readonly(duration),

    volume,

    initialize,

    play,

    pause,

    stop,

    toggle,

    seek,

    setVolume,
  };
}