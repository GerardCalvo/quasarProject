<template>
  <q-card class="my-card">
    <q-img :src="team.logo" height="140px" fit="contain" />

    <q-card-section>
      <div class="text-h6">{{ team.name }}</div>
      <div class="text-subtitle2 text-grey">{{ team.country }}</div>
    </q-card-section>

    <q-card-actions align="right">
      <q-btn flat color="primary" label="Veure" @click="goToDetail" />
    </q-card-actions>
  </q-card>
</template>

<script setup lang="ts">
  import { useRouter } from 'vue-router'
  import type { Team } from 'src/models/team'

  const router = useRouter()

  const props = defineProps<{
    team: Team
  }>()

  async function goToDetail () {
    await router.push(`/team/${props.team.id}`)
  }
</script>