<script setup>
import { onMounted, nextTick } from "vue";

import LoadingScreen from "../Loading/LoadingScreen.vue";
import Envelope from "../Intro/Envelope.vue";

import HeroScene from "../Hero/HeroScene.vue";
import MemoriesGallery from "../Gallery/MemoriesGallery.vue";
import FinalMessage from "../Message/FinalMessage.vue";

import MusicPlayer from "../Shared/MusicPlayer.vue";
import Confetti from "../Shared/Confetti.vue";
import FinalButton from "../Shared/FinalButton.vue";

import { experience } from "../../stores/experience";
import { EXPERIENCE_STATE } from "../../constants/experienceState";

import { useExperience } from "../../composables/useExperience";
import { useAudio } from "../../composables/useAudio";

const { canStart, waitingMessage } = useExperience();
const { play } = useAudio();

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

onMounted(async () => {
  experience.loading = true;
  experience.started = false;

  experience.cakeBlown = false;
  experience.galleryVisible = false;
  experience.messageVisible = false;
  experience.messageFinished = false;
  experience.buttonVisible = false;

  experience.state = EXPERIENCE_STATE.LOADING;

  await sleep(2500);

  experience.loading = false;
  experience.state = EXPERIENCE_STATE.INTRO;
});

async function handleEnvelopeOpen() {
  if (!canStart.value) {
    experience.state = EXPERIENCE_STATE.WARNING;
    return;
  }

  experience.state = EXPERIENCE_STATE.OPENING;

  /*
   * Cette durée sera remplacée plus tard
   * par la fin réelle de l'animation CSS.
   */
  await sleep(1200);

  experience.started = true;
  experience.state = EXPERIENCE_STATE.EXPERIENCE;

  await nextTick();

  await play();
}
</script>

<template>
  <MusicPlayer />

  <LoadingScreen
    v-if="experience.loading"
  />

  <template v-else>

    <Envelope
      v-if="!experience.started"
      :state="experience.state"
      :can-open="canStart"
      :message="waitingMessage"
      @open="handleEnvelopeOpen"
    />

    <main
      v-else
      class="birthday-experience"
    >
      <Confetti
        v-if="experience.cakeBlown"
      />

      <HeroScene />

      <MemoriesGallery
        v-if="experience.galleryVisible"
      />

      <FinalMessage
        v-if="experience.messageVisible"
      />

      <FinalButton
        v-if="experience.buttonVisible"
      />
    </main>

  </template>
</template>

<style scoped>
.birthday-experience {
  width: 100%;
  min-height: 100vh;
}
</style>