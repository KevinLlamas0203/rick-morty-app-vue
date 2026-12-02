<script setup>
import { ref } from 'vue'
import imageRickMorty from './img/rick-morty.png'
import Characters from './components/Characters.vue'

const characters = ref(null)

async function reqApi() {
  const api = await fetch('https://rickandmortyapi.com/api/character')
  const characterApi = await api.json()
  console.log(characterApi)
  characters.value = characterApi.results
}

function resetCharacters() {
  characters.value = null
}
</script>

<template>
  <div>
    <h1 class="title">
      Rick &amp; Morty
    </h1>
    <Characters
      v-if="characters"
      :characters="characters"
      @reset="resetCharacters"
    />
    <template v-else>
      <img
        :src="imageRickMorty"
        alt="rick y morty"
        class="img-home"
      >
      <br>
      <button
        class="btn-search"
        @click="reqApi"
      >
        Buscar Personajes
      </button>
    </template>
  </div>
</template>
