<script setup>
import { ref, watch, computed, unref } from 'vue'
import http from '../lib/http'

const props = defineProps({
  filters: { type: Object, required: true }
})
const emit = defineEmits(['update:filters'])

const filters = computed({
  get: () => unref(props.filters.value),
  set: v => emit('update:filters', v)
})

/** Estado de UI */
const loading = ref(false)
const items = ref([])
const total = ref(0)
const loadError = ref(null)

let requestId = 0
let controller = null

/** Llamada a API con Axios (+ AbortController vía signal)
 *  - Listado:  GET /users?limit=&skip=
 *  - Búsqueda: GET /users/search?q=&limit=&skip=
 *  Respuesta: { users: [...], total, skip, limit }
 */
async function fetchUsers({ q, page, pageSize, signal }) {
  const skip = Math.max(0, (page - 1) * pageSize)

  // Construcción de URL
  const params = new URLSearchParams({ limit: String(pageSize), skip: String(skip) })
  let url = `/users?${params.toString()}`
  if (q && q.trim() !== '') {
    url = `/users/search?${params.toString()}&q=${encodeURIComponent(q)}`
  }

  const res = await http.get(url)
  const data = res.data

  const list = (data.users || []).map(u => ({
    id: u.id,
    name: `${u.firstName} ${u.lastName}`,
    avatar: u.image
  }))

  return { items: list, total: data.total ?? list.length }
}

async function runSearch() {
  const id = ++requestId
  loadError.value = null
  loading.value = true

  if (controller) controller.abort()
  controller = new AbortController()

  try {
    const res = await fetchUsers({
      q: filters.value.query,
      page: filters.value.page,
      pageSize: filters.value.pageSize,
      signal: controller.signal,
    })
    items.value = res.items
    total.value = res.total
  } catch (e) {
    if (id !== requestId) return
    if (e.name !== 'CanceledError' && e.name !== 'AbortError') {
      loadError.value = e?.message || String(e)
      items.value = []
      total.value = 0
    }
  } finally {
    if (id === requestId) loading.value = false
  }
}

watch(
  () => filters.value,
  () => {
    emit('update:filters', { ...filters.value })
    runSearch()
  },
  { deep: true, immediate: true }
)

/** Navegación */
function goTo(p) {
  if (p < 1) return
  emit('update:filters', { ...filters.value, page: p })
}

const totalPages = computed(() =>
  Math.ceil(total.value / filters.value.pageSize)
)

const page = computed(() => filters.value.page)

const pageSizeLocal = computed({
  get: () => filters.value.pageSize,
  set: v =>
    emit('update:filters', {
      ...filters.value,
      pageSize: v,
      page: 1
    })
})

const queryLocal = computed({
  get: () => filters.value.query,
  set: v =>
    emit('update:filters', {
      ...filters.value,
      query: String(v ?? ''),
      page: 1
    })
})
</script>

<template>
  <section>
    <div style="display:flex;gap:8px;align-items:center;margin:8px 0;flex-wrap:wrap">
      <label style="flex:1 1 260px">
        Buscar:
        <input
          v-model.trim="queryLocal"
          type="search"
          placeholder="Nombre… (ej. John)"
          style="width:100%;padding:6px 8px;border:1px solid #ddd;border-radius:8px"
        />
      </label>

      <label>
        Tamaño de página:
        <select v-model.number="pageSizeLocal" style="padding:6px 8px;border-radius:8px;border:1px solid #ddd">
          <option :value="5">5</option>
          <option :value="10">10</option>
          <option :value="20">20</option>
        </select>
      </label>

      <div style="margin-left:auto">
        <strong>{{ total }}</strong> resultados
        <span v-if="loading" aria-busy="true" style="margin-left:8px">Cargando…</span>
      </div>
    </div>

    <p v-if="loadError" style="color:#b00;margin:8px 0">
      Error al cargar usuarios: {{ loadError }}
    </p>

    <ul style="border:1px solid #eee;border-radius:8px;padding:0;margin:0;min-height:52px">
      <li
        v-for="u in items"
        :key="u.id"
        style="list-style:none;padding:10px 12px;border-bottom:1px solid #f2f2f2;display:flex;align-items:center;gap:10px"
      >
        <img
          v-if="u.avatar"
          :src="u.avatar"
          alt=""
          width="32"
          height="32"
          style="width:32px;height:32px;border-radius:50%;object-fit:cover;background:#f3f3f3"
        />
        <span v-else style="display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#f3f3f3;font-size:12px">
          {{ u.name.split(' ').slice(0,2).map(s => s[0]?.toUpperCase() || '').join('') }}
        </span>
        <span>{{ u.name }}</span>
      </li>
      <li v-if="!loading && !loadError && items.length === 0" style="list-style:none;padding:12px;color:#777">
        Sin resultados
      </li>
    </ul>

    <nav style="display:flex;gap:6px;justify-content:center;margin-top:12px">
      <button :disabled="page<=1" @click="goTo(page-1)">Anterior</button>
      <span>Página {{ page }} / {{ totalPages }}</span>
      <button :disabled="page>=totalPages" @click="goTo(page+1)">Siguiente</button>
    </nav>
  </section>
</template>

<style scoped>
button {
  padding: 6px 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: #fafafa;
  cursor: pointer;
}
button[disabled] { opacity: .5; cursor: not-allowed; }
</style>
