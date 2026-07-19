<script setup>

const props = defineProps({

    memory:{

        type:Object,

        required:true

    }

});

</script>

<template>

<article class="memory-card">

    <img

        :src="memory.image"

        :alt="memory.title"

        class="memory-image"

    >

    <div class="memory-content">

        <h3>

            {{ memory.title }}

        </h3>

        <p>

            {{ memory.description }}

        </p>

    </div>

</article>

</template>

<style scoped>

.memory-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 16px;
  border-radius: 20px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.75), rgba(255, 233, 242, 0.5));
  border: 1px solid rgba(255, 158, 201, 0.3);
  box-shadow: var(--shadow-card);
  animation: fadeInUp 0.7s ease both;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.memory-card:nth-of-type(odd) {
  transform: rotate(-1deg);
}

.memory-card:nth-of-type(even) {
  transform: rotate(1deg);
}

.memory-card:hover {
  transform: rotate(0deg) translateY(-4px);
  box-shadow: var(--shadow-soft);
}

.memory-image {
  width: 100%;
  display: block;
  border-radius: 14px;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.6);
}

.memory-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 4px 8px 10px;
}

h3 {
  margin: 0;
  font-family: var(--display);
  font-style: italic;
  font-size: 1.15rem;
  color: var(--ink);
}

p {
  margin: 0;
  line-height: 1.6;
  color: var(--ink-soft);
}

</style>