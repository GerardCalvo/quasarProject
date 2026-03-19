<template>
  <q-layout view="lHh Lpr lFf">

    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense icon="menu" @click="drawer = !drawer" />

        <q-toolbar-title>
          ⚽ Football Teams App
        </q-toolbar-title>

        <div class="row items-center q-gutter-sm">
          <q-icon name="person" />
          <div v-if="auth.user">{{ auth.user.email }}</div>
          <div v-else>Invitado</div>

          <q-btn
            v-if="auth.user"
            flat
            dense
            icon="logout"
            label="Logout"
            @click="logout"
          />
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" side="left" bordered>
      <q-list>
        <q-item clickable to="/">
          <q-item-section>Login</q-item-section>
        </q-item>

        <q-item clickable to="/teams">
          <q-item-section>Teams</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from 'src/stores/auth'

const drawer = ref(false)
const auth = useAuthStore()
const router = useRouter()

function logout () {
  auth.logout()
  void router.push('/')
}
</script>