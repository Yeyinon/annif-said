<script setup>
import { computed } from "vue";

const props = defineProps({
    blown: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits([
    "blow"
]);

const candles = computed(() => {

    if (props.blown) {

        return [
            "🕯️",
            "🕯️",
            "🕯️"
        ];

    }

    return [
        "🕯️🔥",
        "🕯️🔥",
        "🕯️🔥"
    ];

});

function clickCake() {

    if (props.blown) return;

    emit("blow");

}
</script>

<template>

<div
    class="cake-container"
    @click="clickCake"
>

    <div class="cake-glow" :class="{ blown }"></div>

    <div class="candles" :class="{ blown }">

        <span
            v-for="(candle,index) in candles"
            :key="index"
        >
            {{ candle }}
        </span>

    </div>

    <div class="cake" :class="{ blown }">

        🎂

        <span class="smoke" v-if="blown">
            <i></i><i></i><i></i>
        </span>

    </div>

    <div class="plate"></div>

    <p>

        <span v-if="!blown">

            Touchez le gâteau 🎂

        </span>

        <span v-else>

            Merci ❤️

        </span>

    </p>

</div>

</template>

<style scoped>

.cake-container {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  user-select: none;
  gap: 6px;
  padding: 20px;
  transition: transform 0.25s ease;
}

.cake-container:hover {
  transform: scale(1.03);
}

.cake-glow {
  position: absolute;
  top: 42%;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 158, 201, 0.55), rgba(134, 198, 255, 0.3) 60%, transparent 75%);
  filter: blur(24px);
  z-index: 0;
  animation: softPulse 2.8s ease-in-out infinite;
}

.cake-glow.blown {
  animation: softPulse 4.5s ease-in-out infinite;
  opacity: 0.7;
}

.candles {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 14px;
  font-size: 24px;
  filter: drop-shadow(0 4px 6px rgba(90, 40, 20, 0.15));
}

.candles span {
  display: inline-block;
  animation: flicker 1.6s ease-in-out infinite;
}

.candles span:nth-child(2) { animation-delay: 0.2s; }
.candles span:nth-child(3) { animation-delay: 0.4s; }

.candles.blown span {
  animation: none;
}

.cake {
  position: relative;
  z-index: 1;
  font-size: 128px;
  line-height: 1;
  filter: drop-shadow(0 14px 18px rgba(120, 70, 90, 0.25));
  transition: transform 0.4s ease;
}

.cake.blown {
  animation: cakeSettle 0.6s ease;
}

.plate {
  position: relative;
  z-index: 0;
  width: 190px;
  height: 22px;
  margin-top: -14px;
  border-radius: 50%;
  background: linear-gradient(180deg, var(--pink-100), var(--blue-100));
  box-shadow: var(--shadow-card);
}

.smoke {
  position: absolute;
  top: 8%;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 60px;
  pointer-events: none;
}

.smoke i {
  position: absolute;
  bottom: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(160, 150, 170, 0.55);
  filter: blur(2px);
  animation: smokeRise 1.4s ease-out forwards;
}

.smoke i:nth-child(1) { left: 10px; animation-delay: 0s; }
.smoke i:nth-child(2) { left: 28px; animation-delay: 0.15s; }
.smoke i:nth-child(3) { left: 44px; animation-delay: 0.3s; }

p {
  text-align: center;
  font-family: var(--body);
  font-weight: 600;
  color: var(--ink-soft);
  margin-top: 6px;
}

@keyframes flicker {
  0%, 100% { transform: scale(1) rotate(-2deg); opacity: 1; }
  50% { transform: scale(1.15) rotate(2deg); opacity: 0.85; }
}

@keyframes cakeSettle {
  0% { transform: scale(1); }
  35% { transform: scale(0.94) rotate(-1.5deg); }
  70% { transform: scale(1.03) rotate(1deg); }
  100% { transform: scale(1) rotate(0); }
}

@keyframes smokeRise {
  0% { transform: translateY(0) scale(0.6); opacity: 0.6; }
  100% { transform: translateY(-46px) scale(1.3); opacity: 0; }
}

</style>