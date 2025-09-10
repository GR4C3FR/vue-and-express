<script setup>
import { ref, onMounted } from "vue";

const items = ref([]);

onMounted(async () => {
  const res = await fetch("http://localhost:3000/api/items");
  items.value = await res.json();
});
</script>

<template>
  <div class="container">
    <h1>INVENTIONS AND YEAR</h1>
    <ul>
      <li v-for="(item, index) in items" :key="index">
        <span class="invention">{{ item.invention }}</span>
        <span class="year">({{ item.year }})</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
:global(body) {
  margin: 0;
  padding: 0;
  background: #0a0a0a;
  color: #fff;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

.container {
  max-width: 600px;
  margin: 50px auto;
  padding: 20px;
  background: #121212;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(255, 0, 0, 0.2);
  border: 1px solid #ff0000;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
  color: #ff4d4d;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  background: #1e1e1e;
  margin: 10px 0;
  padding: 12px 16px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-left: 4px solid #ff0000;
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
}

li:hover {
  transform: translateY(-3px);
  background: #2a2a2a;
  box-shadow: 0 4px 12px rgba(255, 0, 0, 0.3);
}

.invention {
  font-weight: bold;
  color: #ff4d4d;
}
</style>