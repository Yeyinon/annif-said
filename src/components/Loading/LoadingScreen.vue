<script setup>
import { ref, onMounted } from "vue";

const steps = ref([
  {
    label: "Préparation de la surprise...",
    done: false,
  },
  {
    label: "Chargement des souvenirs...",
    done: false,
  },
  {
    label: "Préparation de la musique...",
    done: false,
  },
  {
    label: "Ouverture de la lettre...",
    done: false,
  },
]);

const currentStep = ref(0);

const sleep = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));

onMounted(async () => {

  for (let i = 0; i < steps.value.length; i++) {

    currentStep.value = i;

    await sleep(500);

    steps.value[i].done = true;

  }

});
</script>

<template>

  <section class="loading-screen">

    <h1>

      ❤️

    </h1>

    <h2>

      Préparation de votre surprise...

    </h2>

    <ul>

      <li
        v-for="(step,index) in steps"
        :key="index"
      >

        <span v-if="step.done">

          ✅

        </span>

        <span v-else-if="index===currentStep">

          ⏳

        </span>

        <span v-else>

          ⭕

        </span>

        {{ step.label }}

      </li>

    </ul>

  </section>

</template>

<style scoped>

.loading-screen {
  width: 100%;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 22px;
  padding: 24px;
  text-align: center;
  animation: fadeInUp 0.7s ease both;
}

.loading-screen h1 {
  font-size: 3.2rem;
  filter: drop-shadow(0 6px 18px rgba(255, 124, 182, 0.55));
  animation: softPulse 1.6s ease-in-out infinite;
}

.loading-screen h2 {
  font-size: clamp(1.1rem, 4vw, 1.4rem);
  font-style: italic;
  background: linear-gradient(90deg, var(--pink-500), var(--blue-500));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

ul {
  list-style: none;
  padding: 0;
  margin: 6px 0 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: min(92vw, 380px);
}

li {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 18px;
  border-radius: 999px;
  background: linear-gradient(120deg, rgba(255, 255, 255, 0.75), rgba(255, 233, 242, 0.55));
  border: 1px solid rgba(255, 158, 201, 0.35);
  box-shadow: var(--shadow-card);
  font-family: var(--body);
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--ink-soft);
  transition: color 0.3s ease, border-color 0.3s ease;
}

li span {
  display: inline-flex;
  width: 22px;
  justify-content: center;
  font-size: 1rem;
}

li:nth-child(1) { animation: fadeInUp 0.4s ease 0.05s both; }
li:nth-child(2) { animation: fadeInUp 0.4s ease 0.15s both; }
li:nth-child(3) { animation: fadeInUp 0.4s ease 0.25s both; }
li:nth-child(4) { animation: fadeInUp 0.4s ease 0.35s both; }

</style>