<script setup>
import { ref } from 'vue'
import UserList from './components/UserList.vue'

// Estado en el padre
const filters = ref({
  query: '',
  page: 1,
  pageSize: 5,
})
</script>

<template>
  <main style="max-width:720px;margin:40px auto;padding:0 16px;font-family:system-ui,Segoe UI,Roboto,Helvetica,Arial,sans-serif">
    <h1 style="margin:0 0 12px">Listado de usuarios</h1>

    <!-- v-model:filters simplifica el two-way binding -->
    <UserList v-model:filters="filters" />

    <pre style="margin-top:16px;background:#f8f8f8;border:1px solid #eee;padding:12px;border-radius:8px;color: #000;">
      Estado en el padre:
      {{ filters }}
    </pre>
  </main>
</template>
