<template>
  <div class="container">
    <h1>Task Details</h1>
    <input v-model="task" placeholder="Task name" />
    <input type="date" v-model="date" />
    <input v-model="location" placeholder="Location" />

    <button @click="startVoice">🎤 Voice</button>
    <button @click="confirmTask">Confirm</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const task = ref('')
const date = ref('')
const location = ref('')

function confirmTask() {
  const newTask = {
    id: Date.now(),
    name: task.value,
    date: date.value,
    location: location.value
  }

  const existing = JSON.parse(localStorage.getItem('tasks')) || []
  existing.push(newTask)
  localStorage.setItem('tasks', JSON.stringify(existing))

  router.push('/location')
}

function startVoice() {
  const recognition = new window.webkitSpeechRecognition()
  recognition.start()
  recognition.onresult = (e) => {
    task.value = e.results[0][0].transcript
  }
}
</script>

<style>
.container {
  max-width: 500px;
  margin: auto;
  padding: 20px;
}

input {
  width: 100%;
  padding: 10px;
  margin-bottom: 10px;
}

button {
  width: 100%;
  padding: 10px;
  margin-top: 10px;
}
</style>