<script setup>
import { computed } from 'vue'

const STATUS = {
  Alive: { label: 'Vivo', css: 'alive' },
  Dead: { label: 'Muerto', css: 'dead' },
}
const STATUS_UNKNOWN = { label: 'Desconocido', css: 'unknown' }

const props = defineProps({
  character: { type: Object, required: true },
  index: { type: Number, default: 0 },
})

const status = computed(() => STATUS[props.character.status] ?? STATUS_UNKNOWN)

const details = computed(() => [
  ['Episodios', props.character.episode?.length ?? 0],
  ['Especie', props.character.species],
  ['Género', props.character.gender],
  ['Origen', props.character.origin?.name],
  ['Ubicación', props.character.location?.name],
])
</script>

<template>
  <article
    class="char-card"
    :style="{ '--i': index }"
  >
    <div class="char-card__media">
      <img
        :src="character.image"
        :alt="character.name"
        loading="lazy"
      >
    </div>

    <div class="char-card__body">
      <h3 class="char-card__name">
        {{ character.name }}
      </h3>
      <span :class="['char-status', `char-status--${status.css}`]">
        {{ status.label }}
      </span>

      <dl class="char-info">
        <div
          v-for="[label, value] in details"
          :key="label"
          class="char-info__row"
        >
          <dt>{{ label }}</dt>
          <dd>{{ value || 'Desconocido' }}</dd>
        </div>
      </dl>
    </div>
  </article>
</template>

<style>
.char-card {
  display: grid;
  grid-template-columns: 170px 1fr;
  background: var(--cp-surface);
  border: 1px solid var(--cp-border);
  border-radius: 16px;
  overflow: hidden;
  /* "backwards" (no "both") para que el hover pueda mover la tarjeta */
  animation: char-card-in 0.4s ease backwards;
  animation-delay: calc(var(--i, 0) * 40ms);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.char-card:hover {
  transform: translateY(-4px);
  border-color: var(--cp-accent);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
}

.char-card__media {
  position: relative;
  min-height: 220px;
  background: #12141b;
}

.char-card__media img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.char-card__body {
  min-width: 0;
  padding: 16px 18px 18px;
}

.char-card__name {
  margin: 0 0 8px;
  font-size: 20px;
  line-height: 1.2;
  overflow-wrap: anywhere;
}

/* ---------- Estado (Vivo / Muerto / Desconocido) ---------- */

.char-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  padding: 4px 12px;
  font-size: 13px;
  font-weight: 600;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
}

.char-status::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}

.char-status--alive {
  color: var(--cp-alive);
  background: rgba(85, 204, 68, 0.12);
}

.char-status--alive::before {
  animation: char-pulse 1.8s ease-out infinite;
}

.char-status--dead {
  color: var(--cp-dead);
  background: rgba(224, 80, 63, 0.12);
}

.char-status--unknown {
  color: var(--cp-unknown);
}

/* ---------- Datos del personaje ---------- */

.char-info {
  display: grid;
  gap: 6px;
  margin: 0;
}

.char-info__row {
  display: grid;
  grid-template-columns: 92px 1fr;
  gap: 8px;
  font-size: 15px;
  line-height: 1.35;
}

.char-info dt {
  color: var(--cp-muted);
}

.char-info dd {
  margin: 0;
  overflow-wrap: anywhere;
}

/* ---------- Animaciones ---------- */

@keyframes char-card-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes char-pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(85, 204, 68, 0.6);
  }
  100% {
    box-shadow: 0 0 0 8px rgba(85, 204, 68, 0);
  }
}

/* ---------- Responsivo ---------- */

@media (max-width: 600px) {
  .char-card {
    grid-template-columns: 120px 1fr;
  }

  .char-card__media {
    min-height: 180px;
  }

  .char-info__row {
    grid-template-columns: 80px 1fr;
    font-size: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .char-card,
  .char-status--alive::before {
    animation: none;
  }

  .char-card {
    transition: none;
  }

  .char-card:hover {
    transform: none;
  }
}
</style>
