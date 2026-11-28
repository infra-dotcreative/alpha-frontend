<script setup lang="ts">
/**
 * AppAccordion — item de accordion reutilizável (padrão visual do Tabler).
 *
 * Uso:
 *   <AppAccordion title="Dados gerais" subtitle="Nome, documento e contato" icon="user" variant="primary" open>
 *     ...conteúdo...
 *   </AppAccordion>
 *
 * Para agrupar vários, basta colocá-los em sequência.
 * Para controlar de fora: <AppAccordion v-model:open="aberto" ... />
 */
const props = withDefaults(
    defineProps<{
      title: string
      subtitle?: string
      /** Nome do ícone Tabler ("user") ou classes completas ("ti ti-user") */
      icon?: string
      /** Cor de fundo do cabeçalho: qualquer cor do Tabler (primary, azure, success, danger...). Vazio = padrão */
      variant?: string
    }>(),
    { subtitle: undefined, icon: undefined, variant: undefined },
)

/**
 * `open` funciona de duas formas:
 *  - <AppAccordion open />            -> apenas o estado inicial (aberto por padrão)
 *  - <AppAccordion v-model:open="x" /> -> controlado pela página
 */
const open = defineModel<boolean>('open', { default: false })

const uid = useId()
const headerId = `${uid}-header`
const bodyId = `${uid}-body`

const iconClass = computed(() => {
  if (!props.icon) return ''
  return props.icon.includes('ti-') ? props.icon : `ti ti-${props.icon}`
})

const variantStyle = computed(() =>
    props.variant
        ? { '--aa-bg': `var(--tblr-${props.variant})`, '--aa-fg': `var(--tblr-${props.variant}-fg, #fff)` }
        : undefined,
)

function toggle() {
  open.value = !open.value
}
</script>

<template>
  <div
      class="accordion app-accordion"
      :class="{ 'app-accordion--variant': !!variant }"
      :style="variantStyle"
  >
    <div class="accordion-item">
      <h2 :id="headerId" class="accordion-header">
        <button
            type="button"
            class="accordion-button"
            :class="{ collapsed: !open }"
            :aria-expanded="open"
            :aria-controls="bodyId"
            @click="toggle"
        >
          <i v-if="iconClass" :class="iconClass" class="app-accordion__icon" aria-hidden="true" />
          <span class="app-accordion__text">
            <span class="app-accordion__title">{{ title }}</span>
            <small v-if="subtitle" class="app-accordion__subtitle">{{ subtitle }}</small>
          </span>
        </button>
      </h2>

      <div
          :id="bodyId"
          class="app-accordion__panel"
          :class="{ 'is-open': open }"
          role="region"
          :aria-labelledby="headerId"
      >
        <div class="app-accordion__panel-inner">
          <div class="accordion-body">
            <slot />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app-accordion__icon {
  font-size: 1.35rem;
  margin-right: 0.75rem;
  color: var(--tblr-primary);
}

.app-accordion__text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.app-accordion__title {
  font-weight: 600;
}

.app-accordion__subtitle {
  font-size: 0.7rem;
  margin-top: 0.1rem;
  color: var(--tblr-secondary);
}

/* Cantos arredondados: o botão do cabeçalho acompanha o arredondamento do item */
.app-accordion {
  --aa-outer-radius: var(--tblr-accordion-border-radius, var(--tblr-border-radius, 4px));
  --aa-inner-radius: calc(var(--aa-outer-radius) - var(--tblr-accordion-border-width, 1px));
  margin-bottom: 1rem; /* equivale ao mb-3; na página, use mb-0 para remover */
}

.app-accordion .accordion-item {
  border-radius: var(--aa-outer-radius);
}

.app-accordion .accordion-item .accordion-header .accordion-button {
  border-radius: var(--aa-inner-radius) var(--aa-inner-radius) 0 0; /* aberto: só os cantos de cima */
}

.app-accordion .accordion-item .accordion-header .accordion-button.collapsed {
  border-radius: var(--aa-inner-radius); /* fechado: todos os cantos */
}

/* Corpo: espaçamento igual nos quatro lados (ajuste --aa-body-padding se precisar) */
.app-accordion .accordion-body {
  --aa-body-padding: 1rem;
  padding: var(--aa-body-padding);
}

/* Cabeçalho colorido (prop variant) */
.app-accordion--variant .accordion-button,
.app-accordion--variant .accordion-button:not(.collapsed) {
  background-color: var(--aa-bg);
  color: var(--aa-fg);
  box-shadow: none;
}

.app-accordion--variant .accordion-button::after {
  filter: brightness(0) invert(1); /* seta clara sobre fundo colorido */
}

.app-accordion--variant .app-accordion__icon,
.app-accordion--variant .app-accordion__subtitle {
  color: inherit;
}

.app-accordion--variant .app-accordion__subtitle {
  opacity: 0.8;
}

/* Abertura/fechamento suave sem depender do JS do Bootstrap */
.app-accordion__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.app-accordion__panel.is-open {
  grid-template-rows: 1fr;
}

.app-accordion__panel-inner {
  min-height: 0;
  overflow: hidden;
  visibility: hidden; /* tira o conteúdo fechado da navegação por teclado */
  transition: visibility 0.3s;
}

.app-accordion__panel.is-open .app-accordion__panel-inner {
  visibility: visible;
}

@media (prefers-reduced-motion: reduce) {
  .app-accordion__panel,
  .app-accordion__panel-inner {
    transition: none;
  }
}
</style>