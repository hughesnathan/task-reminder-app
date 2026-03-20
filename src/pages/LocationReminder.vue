<template>
  <div class="container">
    <h1>Location Reminder</h1>

    <label>
      <input type="checkbox" v-model="alertOnArrival" />
      Alert on arrival
    </label>
    
    <button @click="confirmReminder">Confirm Reminder</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const alertOnArrival = ref(false)

function confirmReminder() {
  localStorage.setItem('alert', alertOnArrival.value)
  router.push('/confirm')
}
</script>