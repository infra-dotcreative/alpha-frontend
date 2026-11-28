<script setup lang="ts">
const props = withDefaults(defineProps<{
  icon: string
  label: string
  value?: string
  color?: 'primary' | 'azure' | 'indigo' | 'cyan'
  /** Qualquer valor CSS de fundo: cor, var(), gradiente... */
  background?: string
}>(), {
  color: 'primary',
})

const cardStyle = computed(() =>
    props.background ? { '--info-card-bg': props.background } : undefined,
)
</script>

<template>
  <div class="card info-card" :style="cardStyle">
    <div class="card-body">
      <div class="row align-items-center">
        <div class="col-auto">
          <span class="avatar info-card__icon" :class="`bg-${color}-lt`">
            <i class="ti" :class="icon" />
          </span>
        </div>
        <div class="col">
          <div class="fw-bold fs-2">{{ value }}</div>
          <small class="text-secondary">{{ label }}</small>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.info-card {
  background: var(--info-card-bg, var(--tblr-card-bg, #fff));
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

/* Card em evidência */
.info-card:hover {
  transform: translateY(-4px);
  border-color: var(--tblr-primary);
  box-shadow: 0 0.75rem 1.5rem rgba(var(--tblr-primary-rgb), 0.18);
}

/* Ícone: aumenta, inclina e volta ao normal */
.info-card:hover .info-card__icon {
  animation: info-card-icon 0.6s ease-in-out;
}

@keyframes info-card-icon {
  0%   { transform: scale(1) rotate(0deg); }
  40%  { transform: scale(1.25) rotate(-12deg); }
  70%  { transform: scale(1.15) rotate(6deg); }
  100% { transform: scale(1) rotate(0deg); }
}

@media (prefers-reduced-motion: reduce) {
  .info-card,
  .info-card:hover .info-card__icon {
    transition: none;
    animation: none;
  }
}
</style>