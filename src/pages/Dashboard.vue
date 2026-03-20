<template>
  <div class="container">
    <h1 class="title">Dashboard</h1>

    <div v-if="tasks.length === 0" class="empty">
      No tasks yet
    </div>

    <div class="task-list">
      <div v-for="task in tasks" :key="task.id" class="task-card">
        <h3>{{ task.name }}</h3>
        <p>📅 {{ task.date }}</p>
        <p>📍 {{ task.location }}</p>
        <button class="delete-btn" @click="deleteTask(task.id)">🗑 Delete</button>
      </div>
    </div>

    <button class="add-btn" @click="goToTask">
      + Add Task
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onActivated } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const tasks = ref([])

function loadTasks() {
  const stored = JSON.parse(localStorage.getItem('tasks')) || []
  tasks.value = stored
}

function deleteTask(id) {
  const updated = tasks.value.filter(task => task.id !== id)
  tasks.value = updated
  localStorage.setItem('tasks', JSON.stringify(updated))
}

// go to task page
function goToTask() {
  router.push('/task')
}
onMounted(loadTasks)

onActivated(loadTasks)
</script>

<style>
.container {
  max-width: 500px;
  margin: auto;
  padding: 20px;
}

.title {
  font-size: 28px;
  margin-bottom: 20px;
}

.delete-btn {
  margin-top: 10px;
  padding: 8px 12px;
  background: #ef4444; 
  border: none;
  border-radius: 6px;
  color: white;
  font-size: 14px;
  cursor: pointer;
  align-self: flex-start;
}

.delete-btn:hover {
  background: #dc2626;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.task-card {
  background: #1e293b;
  padding: 18px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.4);
}

.task-card h3 {
  margin: 0 0 8px 0;
  color: #60a5fa;
}

.task-card p {
  margin: 4px 0;
  font-size: 14px;
}

.add-btn {
  margin-top: 25px;
  width: 100%;
  padding: 14px;
  background: #3b82f6;
  border: none;
  border-radius: 10px;
  color: white;
  font-size: 16px;
}

.empty {
  opacity: 0.6;
  margin-bottom: 20px;
}
</style>