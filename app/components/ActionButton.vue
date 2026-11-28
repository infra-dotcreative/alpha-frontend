<script setup lang="ts">
withDefaults(defineProps<{
  to: string
  label: string
  description?: string
  icon?: string // classe do Tabler Icons, ex.: 'ti ti-users'
  color?: 'primary' | 'azure' | 'indigo' | 'cyan'
}>(), {
  color: 'primary',
})
</script>

<template>
  <NuxtLink :to="to" class="action-button" :class="`action-button--${color}`">
    <span class="action-button__icon">
      <slot name="icon">
        <i v-if="icon" :class="icon" />
      </slot>
    </span>
    <span class="action-button__label">{{ label }}</span>
    <span v-if="description" class="action-button__description">{{ description }}</span>
  </NuxtLink>
</template>

<style scoped>
.action-button {
  --ab-color: var(--tblr-primary);

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;        /* ocupa toda a largura da coluna */
  height: 100%;       /* ocupa toda a altura da coluna */
  min-height: 9rem;
  box-sizing: border-box;
  padding: 1.5rem 1rem;
  text-align: center;
  text-decoration: none;
  color: var(--tblr-body-color);
  background: var(--tblr-bg-surface);
  border: 1px solid var(--tblr-border-color);
  border-radius: var(--tblr-border-radius-lg, 0.5rem);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.action-button:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--ab-color) 35%, var(--tblr-border-color));
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
  color: var(--tblr-body-color);
}

.action-button:focus-visible {
  outline: none;
  border-color: color-mix(in srgb, var(--ab-color) 45%, var(--tblr-border-color));
  box-shadow: 0 0 0 0.2rem color-mix(in srgb, var(--ab-color) 18%, transparent);
}

.action-button__icon {
  display: grid;
  place-items: center;
  width: 3rem;          /* antes: 3.5rem */
  height: 3rem;
  font-size: 1.5rem;    /* antes: 1.75rem */
  color: var(--ab-color);
  background: color-mix(in srgb, var(--ab-color) 12%, transparent);
  border-radius: 50%;
}

.action-button__label {
  font-size: 0.85rem;   /* antes: 1.05rem */
  font-weight: 600;
  color: var(--tblr-cyan);
}

.action-button__description {
  font-size: 0.75rem;   /* antes: 0.8rem */
  color: var(--tblr-secondary);
}

@keyframes action-button-icon-pop {
  0%   { transform: scale(1); }
  30%  { transform: scale(1.25); }  /* pico: cresce rápido */
  100% { transform: scale(1); }     /* volta gradualmente */
}

.action-button:hover .action-button__icon,
.action-button:focus-visible .action-button__icon {
  animation: action-button-icon-pop 0.6s ease-out;
}

/* Respeita quem prefere menos movimento */
@media (prefers-reduced-motion: reduce) {
  .action-button:hover .action-button__icon,
  .action-button:focus-visible .action-button__icon {
    animation: none;
  }
}

/* Variações em tons de azul */
.action-button--azure  { --ab-color: var(--tblr-azure); }
.action-button--indigo { --ab-color: var(--tblr-indigo); }
.action-button--cyan   { --ab-color: var(--tblr-cyan); }
</style>