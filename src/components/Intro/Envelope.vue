<script setup>
import { ref, computed, watch } from "vue";
import { EXPERIENCE_STATE } from "../../constants/experienceState";
import WarningLetter from "./WarningLetter.vue";

const props = defineProps({
  state: {
    type: String,
    required: true,
  },

  canOpen: {
    type: Boolean,
    required: true,
  },

  message: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["open"]);

const showLetter = ref(false);
const isBusy = ref(false);

const isClosed = computed(
  () => props.state === EXPERIENCE_STATE.INTRO
);

const isWarning = computed(
  () => props.state === EXPERIENCE_STATE.WARNING
);

const isOpening = computed(
  () => props.state === EXPERIENCE_STATE.OPENING
);

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function handleClick() {
  if (isBusy.value) return;

  isBusy.value = true;

  if (props.canOpen) {
    emit("open");
    return;
  }

  await sleep(200);

  showLetter.value = true;
}

async function closeLetter() {
  showLetter.value = false;

  await sleep(300);

  isBusy.value = false;
}

watch(
  () => props.state,
  (value) => {
    if (value === EXPERIENCE_STATE.INTRO) {
      isBusy.value = false;
    }
  }
);
</script>

<template>
  <section class="envelope-container">

    <div
      class="envelope"
      :class="{
        closed: isClosed,
        warning: isWarning,
        opening: isOpening
      }"
      @click="handleClick"
    >

      <div class="envelope-glow"></div>

      <div class="envelope-back">
        <div class="envelope-shadow-fold"></div>
      </div>

      <div class="letter-placeholder">
        <span class="letter-card">💌</span>
      </div>

      <div class="envelope-flap">
        <span class="seal">❤️</span>
      </div>

      <span class="sparkle sparkle-1">✦</span>
      <span class="sparkle sparkle-2">✧</span>
      <span class="sparkle sparkle-3">✦</span>

    </div>

    <p class="hint">
      Clique sur l'enveloppe ❤️
    </p>

    <WarningLetter
      v-if="showLetter"
      :message="message"
      @close="closeLetter"
    />

  </section>
</template>

<style scoped>

.envelope-container {
  min-height: 100svh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  padding: 24px;
  text-align: center;
  animation: fadeInUp 0.8s ease both;
}

.envelope {
  width: 280px;
  height: 190px;
  position: relative;
  cursor: pointer;
  user-select: none;
  perspective: 1200px;
  transition: transform 0.35s ease;
}

.envelope:hover {
  transform: translateY(-6px);
}

.envelope-glow {
  position: absolute;
  inset: -30px;
  z-index: 0;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 158, 201, 0.45), rgba(134, 198, 255, 0.25) 60%, transparent 75%);
  filter: blur(18px);
  animation: softPulse 3.2s ease-in-out infinite;
}

.envelope-back {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: 14px;
  background: linear-gradient(160deg, var(--blush-100), var(--pink-100) 55%, var(--blue-100));
  box-shadow: var(--shadow-soft), inset 0 0 0 1px rgba(255, 255, 255, 0.6);
  overflow: hidden;
}

.envelope-shadow-fold {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(35deg, transparent 49%, rgba(90, 60, 100, 0.08) 50%, transparent 51%),
    linear-gradient(145deg, transparent 49%, rgba(90, 60, 100, 0.08) 50%, transparent 51%);
}

.letter-placeholder {
  position: absolute;
  left: 50%;
  top: 62%;
  transform: translate(-50%, -35%);
  z-index: 2;
  transition: transform 0.5s ease;
}

.letter-card {
  display: inline-flex;
  font-size: 40px;
  filter: drop-shadow(0 6px 10px rgba(60, 40, 70, 0.18));
}

.envelope-flap {
  position: absolute;
  inset: 0;
  z-index: 3;
  clip-path: polygon(0 0, 100% 0, 50% 58%);
  background: linear-gradient(150deg, var(--pink-300), var(--pink-400) 60%, var(--blue-300));
  transform-origin: top center;
  box-shadow: inset 0 -6px 10px -6px rgba(60, 30, 60, 0.25);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 8px;
  transition: transform 0.6s cubic-bezier(0.45, 0, 0.2, 1);
}

.seal {
  font-size: 26px;
  transform: translateY(6px);
  filter: drop-shadow(0 3px 6px rgba(90, 20, 60, 0.35));
  animation: softPulse 2.4s ease-in-out infinite;
}

.sparkle {
  position: absolute;
  z-index: 4;
  color: var(--blue-400);
  font-size: 18px;
  opacity: 0.5;
  pointer-events: none;
  animation: sparkleTwinkle 2.6s ease-in-out infinite;
}

.sparkle-1 { top: -14px; left: 6%; animation-delay: 0s; }
.sparkle-2 { top: 40%; right: -18px; color: var(--pink-400); animation-delay: 0.8s; }
.sparkle-3 { bottom: -10px; left: 38%; animation-delay: 1.6s; }

.hint {
  font-family: var(--body);
  font-weight: 600;
  color: var(--ink-soft);
  letter-spacing: 0.02em;
}

/* ---------- états ---------- */

.closed:hover .envelope-flap {
  transform: rotateX(-6deg);
}

.warning .envelope {
  animation: shakeNo 0.5s ease;
}

.warning .envelope-flap {
  animation: shakeNo 0.5s ease;
}

.opening .envelope-flap {
  transform: rotateX(-165deg);
  box-shadow: none;
}

.opening .letter-placeholder {
  transform: translate(-50%, -160%) scale(1.05);
  transition: transform 0.7s cubic-bezier(0.34, 1.4, 0.4, 1) 0.15s;
}

.opening .envelope-glow {
  opacity: 0.9;
  animation: softPulse 0.6s ease-in-out infinite;
}

@keyframes shakeNo {
  0%, 100% { transform: translateX(0) rotate(0); }
  20% { transform: translateX(-6px) rotate(-2deg); }
  40% { transform: translateX(5px) rotate(2deg); }
  60% { transform: translateX(-4px) rotate(-1.5deg); }
  80% { transform: translateX(3px) rotate(1deg); }
}

</style>