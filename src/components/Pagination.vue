<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, required: true },
  totalPages: { type: Number, required: true },
})

const emit = defineEmits(['change'])

// Ej.: [1, "ellipsis-start", 4, 5, 6, "ellipsis-end", 20]
function getPageItems(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const items = [1]
  const start = Math.max(3, current - 1)
  const end = Math.min(total - 2, current + 1)

  if (start > 3) items.push('ellipsis-start')
  else items.push(2)

  for (let i = start; i <= end; i++) items.push(i)

  if (end < total - 2) items.push('ellipsis-end')
  else items.push(total - 1)

  items.push(total)
  return items
}

const pageItems = computed(() => getPageItems(props.page, props.totalPages))
</script>

<template>
  <nav
    v-if="totalPages > 1"
    class="pagination"
    aria-label="Paginación de personajes"
  >
    <button
      type="button"
      class="page-btn"
      :disabled="page === 1"
      aria-label="Página anterior"
      @click="emit('change', page - 1)"
    >
      <span aria-hidden="true">‹</span>
      <span class="page-btn__text">Anterior</span>
    </button>

    <ul class="page-list">
      <template
        v-for="item in pageItems"
        :key="item"
      >
        <li v-if="typeof item === 'number'">
          <button
            type="button"
            class="page-btn"
            :aria-current="item === page ? 'page' : undefined"
            :aria-label="`Ir a la página ${item}`"
            @click="emit('change', item)"
          >
            {{ item }}
          </button>
        </li>
        <li
          v-else
          class="page-ellipsis"
          aria-hidden="true"
        >
          …
        </li>
      </template>
    </ul>

    <button
      type="button"
      class="page-btn"
      :disabled="page === totalPages"
      aria-label="Página siguiente"
      @click="emit('change', page + 1)"
    >
      <span class="page-btn__text">Siguiente</span>
      <span aria-hidden="true">›</span>
    </button>
  </nav>
</template>

<style>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 36px;
}

.page-list {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.page-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 40px;
  height: 40px;
  padding: 0 12px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  color: var(--cp-text);
  background: var(--cp-surface);
  border: 1px solid var(--cp-border);
  border-radius: 10px;
  cursor: pointer;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.page-btn:hover:not(:disabled):not([aria-current="page"]) {
  color: var(--cp-accent);
  border-color: var(--cp-accent);
}

.page-btn[aria-current="page"] {
  color: #ffffff;
  background: var(--cp-accent);
  border-color: var(--cp-accent);
  box-shadow: 0 4px 12px rgba(27, 169, 76, 0.45);
  cursor: default;
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-ellipsis {
  min-width: 24px;
  text-align: center;
  color: var(--cp-muted);
}

@media (max-width: 600px) {
  .page-btn {
    min-width: 38px;
    height: 38px;
    padding: 0 10px;
  }

  .page-btn__text {
    display: none;
  }
}
</style>
