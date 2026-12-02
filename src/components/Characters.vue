<script setup>
import { computed, ref, watch } from 'vue'
import CharacterCard from './CharacterCard.vue'
import Pagination from './Pagination.vue'

const PAGE_SIZES = [6, 12, 24]

const props = defineProps({
  characters: { type: Array, default: () => [] },
})

// En lugar de recibir setCharacters (React), el componente avisa al padre
const emit = defineEmits(['reset'])

const topRef = ref(null)
const page = ref(1)
const pageSize = ref(PAGE_SIZES[0])

// Descarta valores null/undefined que pudieran venir en el arreglo
const list = computed(() =>
  Array.isArray(props.characters) ? props.characters.filter(Boolean) : [],
)

const totalPages = computed(() =>
  Math.max(1, Math.ceil(list.value.length / pageSize.value)),
)
const currentPage = computed(() => Math.min(page.value, totalPages.value))
const startIndex = computed(() => (currentPage.value - 1) * pageSize.value)
const visible = computed(() =>
  list.value.slice(startIndex.value, startIndex.value + pageSize.value),
)

// Si llega una nueva búsqueda o cambia el tamaño de página, vuelve a la primera
watch([() => props.characters, pageSize], () => {
  page.value = 1
})

function goToPage(n) {
  page.value = Math.min(Math.max(n, 1), totalPages.value)
  topRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function resetCharacters() {
  emit('reset')
}
</script>

<template>
  <section class="chars-page">
    <header
      ref="topRef"
      class="chars-header"
    >
      <h1 class="chars-title">
        Personajes
      </h1>
      <button
        type="button"
        class="chars-back"
        @click="resetCharacters"
      >
        ← Volver al Home
      </button>
    </header>

    <p
      v-if="list.length === 0"
      class="chars-empty"
    >
      No hay personajes para mostrar.
    </p>

    <template v-else>
      <div class="chars-toolbar">
        <p class="chars-count">
          Mostrando
          <strong>{{ startIndex + 1 }}–{{ startIndex + visible.length }}</strong>
          de <strong>{{ list.length }}</strong> personajes
        </p>

        <label class="chars-pagesize">
          Por página
          <select v-model.number="pageSize">
            <option
              v-for="size in PAGE_SIZES"
              :key="size"
              :value="size"
            >
              {{ size }}
            </option>
          </select>
        </label>
      </div>

      <!-- :key="currentPage" reinicia la animación de entrada al cambiar de página -->
      <div
        :key="currentPage"
        class="char-grid"
      >
        <CharacterCard
          v-for="(character, i) in visible"
          :key="character.id ?? startIndex + i"
          :character="character"
          :index="i"
        />
      </div>

      <Pagination
        :page="currentPage"
        :total-pages="totalPages"
        @change="goToPage"
      />
    </template>

    <footer class="chars-footer">
      <button
        type="button"
        class="chars-back"
        @click="resetCharacters"
      >
        Volver al Home para buscar más personajes
      </button>
    </footer>
  </section>
</template>

<style>
.chars-page {
  --cp-bg: #0f1117;
  --cp-surface: #1a1d26;
  --cp-border: #2b3040;
  --cp-text: #eceff4;
  --cp-muted: #98a0b3;
  --cp-accent: #1ba94c;
  --cp-accent-soft: rgba(27, 169, 76, 0.15);
  --cp-alive: #55cc44;
  --cp-dead: #e0503f;
  --cp-unknown: #98a0b3;

  box-sizing: border-box;
  min-height: 100vh;
  padding: 40px clamp(16px, 4vw, 56px) 56px;
  background:
    radial-gradient(
      900px 400px at 85% -10%,
      rgba(27, 169, 76, 0.12),
      transparent 60%
    ),
    var(--cp-bg);
  color: var(--cp-text);
  text-align: left;
}

.chars-page *,
.chars-page *::before,
.chars-page *::after {
  box-sizing: border-box;
}

.chars-page :focus-visible {
  outline: 2px solid var(--cp-accent);
  outline-offset: 2px;
}

/* ---------- Encabezado ---------- */

.chars-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
  scroll-margin-top: 16px;
}

.chars-title {
  margin: 0;
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 800;
  letter-spacing: -0.02em;
}

.chars-title::after {
  content: "";
  display: block;
  width: 56px;
  height: 4px;
  margin-top: 10px;
  border-radius: 2px;
  background: var(--cp-accent);
}

.chars-back {
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  color: var(--cp-text);
  background: transparent;
  border: 1px solid var(--cp-border);
  border-radius: 999px;
  padding: 10px 18px;
  cursor: pointer;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.chars-back:hover {
  color: var(--cp-accent);
  border-color: var(--cp-accent);
  background: var(--cp-accent-soft);
}

/* ---------- Barra superior (conteo + por página) ---------- */

.chars-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
  color: var(--cp-muted);
  font-size: 14px;
}

.chars-count {
  margin: 0;
}

.chars-count strong {
  color: var(--cp-text);
}

.chars-pagesize {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.chars-pagesize select {
  font: inherit;
  color: var(--cp-text);
  background: var(--cp-surface);
  border: 1px solid var(--cp-border);
  border-radius: 8px;
  padding: 6px 10px;
  cursor: pointer;
}

.chars-empty {
  padding: 48px 0;
  text-align: center;
  color: var(--cp-muted);
}

/* ---------- Grid de tarjetas ---------- */

.char-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 400px), 1fr));
  gap: 20px;
}

/* ---------- Pie ---------- */

.chars-footer {
  display: flex;
  justify-content: center;
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--cp-border);
}

/* ---------- Responsivo ---------- */

@media (max-width: 600px) {
  .chars-page {
    padding: 24px 16px 40px;
  }
}
</style>
