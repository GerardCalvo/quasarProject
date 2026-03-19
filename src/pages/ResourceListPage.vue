<template>
  <q-page class="q-pa-md">

    <div class="text-h5 q-mb-md">Equips de Futbol</div>

    <div class="row q-col-gutter-md">
      <div v-for="team in teams" :key="team.id" class="col-12 col-md-4">
        <TeamCard :team="team" />
      </div>
    </div>

  </q-page>
</template>

<script setup lang="ts">
import TeamCard from 'components/TeamCard.vue'
import type { Team } from 'src/models/team'
import barca from 'src/assets/img/Barca.webp'
import madrid from 'src/assets/img/Madrid.webp'
import manchesterU from 'src/assets/img/ManchesterU.webp'

const teams: Team[] = [
  { id: 1, name: 'FC Barcelona', country: 'Spain', logo: barca },
  { id: 2, name: 'Real Madrid', country: 'Spain', logo: madrid },
  { id: 3, name: 'Manchester United', country: 'UK', logo: manchesterU }
]
</script>