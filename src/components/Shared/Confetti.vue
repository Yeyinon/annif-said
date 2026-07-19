<script setup>
/*
 * Ce composant est purement visuel : il ne lit ni ne modifie
 * l'état de l'expérience. Il se contente de générer quelques
 * confettis et petits cœurs qui tombent, puis disparaît de
 * lui-même (v-if="experience.cakeBlown" côté parent).
 */
import { ref } from "vue";

const palette = ["pink-a", "pink-b", "blue-a", "blue-b"];

const pieces = ref(
  Array.from({ length: 26 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 2.6 + Math.random() * 1.8,
    drift: (Math.random() - 0.5) * 140,
    rotate: Math.random() * 360,
    size: 6 + Math.random() * 6,
    color: palette[i % palette.length],
    heart: i % 6 === 0,
  }))
);
</script>

<template>

  <div class="confetti" aria-hidden="true">

    <span
      v-for="piece in pieces"
      :key="piece.id"
      class="piece"
      :class="[piece.color, { heart: piece.heart }]"
      :style="{
        left: piece.left + '%',
        animationDelay: piece.delay + 's',
        animationDuration: piece.duration + 's',
        '--drift': piece.drift + 'px',
        '--rot': piece.rotate + 'deg',
        width: piece.heart ? undefined : piece.size + 'px',
        height: piece.heart ? undefined : piece.size + 'px',
      }"
    >{{ piece.heart ? '♥' : '' }}</span>

  </div>

</template>

<style scoped>

.confetti {
  position: fixed;
  inset: 0;
  z-index: 900;
  overflow: hidden;
  pointer-events: none;
}

.piece {
  position: absolute;
  top: -5%;
  display: block;
  border-radius: 2px;
  animation-name: fall;
  animation-timing-function: ease-in;
  animation-fill-mode: forwards;
}

.piece.heart {
  font-size: 18px;
  line-height: 1;
  color: var(--pink-400);
}

.pink-a { background: var(--pink-300); }
.pink-b { background: var(--pink-400); }
.blue-a { background: var(--blue-300); }
.blue-b { background: var(--blue-400); }

@keyframes fall {
  0% {
    transform: translate(0, 0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translate(var(--drift), 108vh) rotate(var(--rot));
    opacity: 0.15;
  }
}

</style>
