<template>
  <q-page class="q-pa-md">

    <q-btn
        flat
        icon="arrow_back"
        label="Volver"
        class="q-mb-md"
        @click="goBack"
      />
      
    <q-card class="q-pa-md">

      <div class="text-h5 q-mb-md">
        {{ team?.name }}
      </div>

      <q-img
        :src="team?.logo"
        height="200px"
        fit="contain"
      />

      <div class="q-mt-md text-subtitle1">
        País: {{ team?.country }}
      </div>

    </q-card>

  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Team } from 'src/models/team'

const route = useRoute()
const router = useRouter()

const teams: Team[] = [
  { id: 1, name: 'FC Barcelona', country: 'Spain', logo: new URL('../assets/img/Barca.webp', import.meta.url).href },
  { id: 2, name: 'Real Madrid', country: 'Spain', logo: new URL('../assets/img/Barca.webp', import.meta.url).href },
  { id: 3, name: 'Manchester United', country: 'UK', logo: new URL('../assets/img/Barca.webp', import.meta.url).href }
]

const team = computed(() =>
  teams.find(t => t.id === Number(route.params.id))
)

function goBack () {
  void router.push('/teams')
}
</script>