<script setup>
import birthday from "../../data/birthday";

import TypeWriter from "./TypeWriter.vue";

import { experience } from "../../stores/experience";

function finishMessage() {

    experience.messageFinished = true;

    experience.buttonVisible = true;

}
</script>

<template>

<section class="final-message">

    <h2>

        💌 Un dernier message pour toi...

    </h2>

    <TypeWriter

        :text="birthday.finalMessage"

        @finished="finishMessage"

    />

</section>

</template>

<style scoped>

.final-message {
  width: 100%;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 36px;
  padding: 80px 20px;
}

.final-message h2 {
  text-align: center;
  font-style: italic;
  background: linear-gradient(100deg, var(--pink-500), var(--blue-500));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: fadeInUp 0.6s ease both;
}

</style>