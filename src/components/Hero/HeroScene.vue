<script setup>
import { ref } from "vue";

import BirthdayCake from "./BirthdayCake.vue";

import { experience } from "../../stores/experience";

import { useAudio } from "../../composables/useAudio";

import birthday from "../../data/birthday";

const { play } = useAudio();

const blowing = ref(false);

const instruction = ref("Touchez le gâteau 🎂");

const sleep = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));

async function handleBlow() {

    if(blowing.value) return;

    if(experience.cakeBlown) return;

    blowing.value = true;

    instruction.value = "✨ Un instant...";

    experience.cakeBlown = true;

    await sleep(500);

    await play();

    await sleep(500);

    experience.galleryVisible = true;

    experience.messageVisible = true;

    experience.buttonVisible = true;

    blowing.value = false;

}
</script>

<template>

<section class="hero-scene">

    <h1>

        Joyeux anniversaire {{ birthday.name }} ❤️

    </h1>

    <h2>

        {{ birthday.age }} ans aujourd'hui 🎉

    </h2>

    <BirthdayCake

        :blown="experience.cakeBlown"

        @blow="handleBlow"

    />

    <p class="instruction">

        {{ instruction }}

    </p>

</section>

</template>

<style scoped>

.hero-scene {
  width: 100%;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 22px;
  padding: 60px 24px;
  text-align: center;
  animation: fadeInUp 0.8s ease both;
}

h1 {
  text-align: center;
  background: linear-gradient(100deg, var(--pink-500), var(--blue-500));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

h2 {
  text-align: center;
  font-style: italic;
  font-weight: 400;
  color: var(--ink-soft);
}

.instruction {
  text-align: center;
  font-family: var(--body);
  font-weight: 600;
  color: var(--ink-soft);
  padding: 10px 22px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(255, 158, 201, 0.4);
  box-shadow: var(--shadow-card);
}

</style>