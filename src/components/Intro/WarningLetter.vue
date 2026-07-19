<script setup>
import { ref, onMounted } from "vue";

const props = defineProps({
  message: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["close"]);

const displayedMessage = ref("");

const isTyping = ref(true);

const typingSpeed = 35;

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

onMounted(async () => {
  displayedMessage.value = "";

  for (const letter of props.message) {
    displayedMessage.value += letter;
    await sleep(typingSpeed);
  }

  isTyping.value = false;
});

function closeLetter() {
  emit("close");
}
</script>

<template>
  <div class="overlay">

    <article class="letter">

      <span class="letter-seal">🤍</span>

      <pre :class="{ typing: isTyping }">{{ displayedMessage }}</pre>

      <button
        :disabled="isTyping"
        @click="closeLetter"
      >
        D'accord ❤️
      </button>

    </article>

  </div>
</template>

<style scoped>

.overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  background: linear-gradient(160deg, rgba(255, 233, 242, 0.75), rgba(211, 236, 255, 0.75));
  backdrop-filter: blur(6px);
  animation: fadeInUp 0.35s ease both;
}

.letter {
  position: relative;
  width: 520px;
  max-width: 100%;
  padding: 44px 34px 34px;
  border-radius: 18px;
  text-align: center;
  background: var(--paper);
  border: 1px solid var(--paper-line);
  box-shadow: var(--shadow-soft);
  animation: fadeInUp 0.45s cubic-bezier(0.34, 1.2, 0.4, 1) 0.05s both;
}

.letter::before {
  content: '';
  position: absolute;
  inset: 10px;
  border-radius: 12px;
  border: 1px dashed rgba(255, 158, 201, 0.45);
  pointer-events: none;
}

.letter-seal {
  position: absolute;
  top: -22px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 30px;
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(145deg, var(--pink-200), var(--blue-200));
  box-shadow: var(--shadow-card);
}

pre {
  white-space: pre-wrap;
  word-break: break-word;
  font-family: var(--type);
  font-size: 0.95rem;
  line-height: 1.85;
  color: var(--ink);
  text-align: left;
  margin-top: 6px;
}

pre.typing::after {
  content: '▍';
  color: var(--pink-500);
  animation: blinkCaret 0.9s step-end infinite;
}

button {
  margin-top: 28px;
  cursor: pointer;
  border: none;
  padding: 13px 30px;
  border-radius: 999px;
  font-size: 0.95rem;
  color: var(--white);
  background: linear-gradient(120deg, var(--pink-400), var(--blue-400));
  box-shadow: var(--shadow-card);
  transition: transform 0.25s ease, box-shadow 0.25s ease, opacity 0.25s ease;
}

button:not(:disabled):hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 30px -12px rgba(120, 70, 130, 0.4);
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

</style>