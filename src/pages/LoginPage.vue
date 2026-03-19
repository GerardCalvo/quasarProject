<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-md" style="width: 350px">
      <q-card-section>
        <div class="text-h6">Login</div>
      </q-card-section>

      <q-form @submit="onLogin">
        <q-input v-model="email" label="Email" filled />
        <q-input v-model="password" label="Password" type="password" filled class="q-mt-md" />

        <q-btn label="Entrar" type="submit" color="primary" class="full-width q-mt-md" />
      </q-form>

      <q-separator class="q-my-md" />

      <q-btn flat label="Ir a registro" color="primary" class="full-width" @click="goRegister" />
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from 'src/stores/auth'

const email = ref('')
const password = ref('')

const router = useRouter()
const auth = useAuthStore()

async function onLogin () {
  const ok = auth.login(email.value, password.value)

  if (!ok) {
    alert('Usuario o contraseña incorrectos')
    return
  }

  await router.push('/teams')
}

async function goRegister () {
  await router.push('/register')
}
</script>