<script setup>

import birthday from "../../data/birthday";

import MemoryCard from "./MemoryCard.vue";

</script>

<template>

<section class="gallery">

    <header>

        <h2>

            Quelques souvenirs de toi... ✨

        </h2>

        <p>

            Parce qu'une photo raconte parfois plus que des mots.

        </p>

    </header>

    <MemoryCard

        v-for="(memory,index) in birthday.memories"

        :key="index"

        :memory="memory"

    />

</section>

</template>

<style scoped>

.gallery {
  width: 100%;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  gap: 56px;
  padding: 80px 20px;
  max-width: 640px;
  margin: 0 auto;
}

header {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 10px;
  animation: fadeInUp 0.7s ease both;
}

header h2 {
  background: linear-gradient(100deg, var(--pink-500), var(--blue-500));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

header p {
  font-style: italic;
}

</style>