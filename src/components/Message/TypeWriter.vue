<script setup>
import { ref, watch } from "vue";

const props = defineProps({

    text:{
        type:String,
        required:true
    }

});

const emit = defineEmits([
    "finished"
]);

const displayed = ref("");

const typing = ref(false);

const speed = 35;

const sleep = (ms)=>
    new Promise(resolve=>setTimeout(resolve,ms));

async function write(){

    displayed.value="";

    typing.value=true;

    for(const char of props.text){

        displayed.value+=char;

        await sleep(speed);

    }

    typing.value=false;

    emit("finished");

}

watch(

()=>props.text,

()=>{

    write();

},

{

immediate:true

}

);

</script>

<template>

<div class="letter-paper">

<pre :class="{ typing }">

{{ displayed }}

</pre>

</div>

</template>

<style scoped>

.letter-paper {
  width: min(92vw, 560px);
  padding: 40px 32px;
  border-radius: 4px 4px 18px 18px;
  background: var(--paper);
  border: 1px solid var(--paper-line);
  border-top: 6px solid;
  border-image: linear-gradient(90deg, var(--pink-300), var(--blue-300)) 1;
  box-shadow: var(--shadow-soft);
  animation: fadeInUp 0.6s ease both;
}

pre {
  white-space: pre-wrap;
  font-family: var(--type);
  font-size: 0.98rem;
  line-height: 1.9;
  color: var(--ink);
  margin: 0;
  text-align: left;
}

pre.typing::after {
  content: '▍';
  color: var(--pink-500);
  animation: blinkCaret 0.9s step-end infinite;
}

</style>