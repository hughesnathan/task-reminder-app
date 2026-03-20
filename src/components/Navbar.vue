<template>
  <div>
    <div class="navbar">
      <button class="menu-btn" @click="toggleMenu">☰ Menu</button>
    </div>

    <div v-if="open" class="overlay" @click="toggleMenu"></div>
    <div :class="['side-menu', { open }]">
      <button class="close-btn" @click="toggleMenu">✕</button>
      <router-link @click="toggleMenu" to="/">Dashboard</router-link>
      <router-link @click="toggleMenu" to="/task">Task</router-link>
      <router-link @click="toggleMenu" to="/location">Location</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const open = ref(false)

function toggleMenu() {
  open.value = !open.value
}
</script>

<style>
.navbar {
  display: flex;
  align-items: center;       
  justify-content: center;   
  height: 60px;
  background: #020617;
  position: relative;        
}


.side-menu button {
  position: absolute;
  right: 15px;   
  top: 15px;

  font-size: 22px;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
}

.navbar h2 {
  margin: 0;
  color: white;
  font-size: 20px;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
}

.side-menu {
  position: fixed;
  top: 0;
  left: -250px;
  width: 250px;
  height: 100%;
  background: #1e293b;
  padding: 20px;
  display: flex;
  flex-direction: column;
  transition: 0.3s;
  z-index: 1000;
}

.side-menu.open {
  left: 0;
}

.side-menu a {
  color: white;
  text-decoration: none;
  padding: 12px 0;
  font-size: 16px;
}

.side-menu a:hover {
  color: #60a5fa;
}

.menu-btn {
  position: absolute;       
  left: 15px;                
  font-size: 22px;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
}
</style>