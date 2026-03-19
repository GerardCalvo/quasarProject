<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-md" style="width: 350px">
      <q-card-section>
        <div class="text-h6">Registro</div>
      </q-card-section>

      <q-form @submit="onRegister">
        <q-input v-model="email" label="Email" filled />
        <q-input v-model="password" label="Password" type="password" filled class="q-mt-md" />

        <q-btn label="Crear cuenta" type="submit" color="primary" class="full-width q-mt-md" />
      </q-form>

      <q-btn flat label="Volver a login" class="full-width q-mt-md" @click="goLogin" />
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

async function onRegister () {
  const ok = auth.register(email.value, password.value)

  if (!ok) {
    alert('El usuario ya existe')
    return
  }

  await router.push('/')
}

async function goLogin () {
  await router.push('/')
}
</script>