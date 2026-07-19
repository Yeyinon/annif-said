<script setup>
import { onMounted } from "vue";

import birthday from "../../data/birthday";
import { useAudio } from "../../composables/useAudio";

const { initialize } = useAudio();

onMounted(() => {
  initialize(birthday.music);
});
</script>

<template>
  <!--
    Ce composant n'affiche volontairement rien.
    Son rôle est uniquement d'initialiser
    le lecteur audio de l'application.
  -->
</template>