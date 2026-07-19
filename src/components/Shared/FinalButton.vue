<script setup>
import birthday from "../../data/birthday";

function openWhatsapp(){

    window.open(

        birthday.whatsapp,

        "_blank"

    );

}
</script>

<template>

<section class="final-button">

    <h2>

        ❤️ Merci d'avoir ouvert cette surprise

    </h2>

    <p>

        J'espère qu'elle t'aura donné le sourire.

    </p>

    <button

        @click="openWhatsapp"

    >

        M'écrire sur WhatsApp 💚

    </button>

</section>

</template>

<style scoped>

.final-button {
  width: 100%;
  min-height: 60svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 22px;
  padding: 60px 24px;
  text-align: center;
  animation: fadeInUp 0.7s ease both;
}

.final-button h2 {
  font-style: italic;
}

button {
  cursor: pointer;
  border: none;
  margin-top: 6px;
  padding: 16px 36px;
  border-radius: 999px;
  font-size: 1rem;
  color: var(--white);
  background: linear-gradient(120deg, var(--pink-400), var(--blue-400));
  box-shadow: var(--shadow-card);
  animation: softPulse 2.6s ease-in-out infinite;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

button:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: var(--shadow-soft);
}

</style>