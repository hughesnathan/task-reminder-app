<template>
  <div class="container">
    <h1>✅ Reminder Set!</h1>

    <p>Task saved.</p>
    <p v-if="alert">Alert on arrival is ON</p>

    <button @click="goHome">Back to Dashboard</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const alert = localStorage.getItem('alert') === 'true'

function goHome() {
  router.push('/')
}
</script>

<style>
.container {
  text-align: center;
  margin-top: 100px;
}
</style>