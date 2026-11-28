<script setup lang="ts">
const html = computed(() => renderInline(props.message ?? ''))

type Placement = 'top' | 'bottom' | 'start' | 'end'

const props = withDefaults(defineProps<{
  title?: string
  icon?: string          // 'info-circle' ou classe completa 'ti ti-help'
  message?: string       // markdown
  variant?: string       // cor do Tabler: blue, azure, red...
  placement?: Placement
  width?: number
  delay?: number         // ms antes de abrir
}>(), {
  icon: 'info-circle',
  variant: 'blue',
  placement: 'top',
  width: 280,
  delay: 100,
  title: 'Dica'
})

const iconClass = computed(() =>
    props.icon.includes(' ') ? props.icon : `ti ti-${props.icon}`)
//const html = computed(() => renderMarkdown(props.message))

const id = useId()
const trigger = ref<HTMLElement | null>(null)
const pop = ref<HTMLElement | null>(null)
const open = ref(false)
const pos = reactive({ top: 0, left: 0 })
let timer: ReturnType<typeof setTimeout> | undefined

function cancel() { clearTimeout(timer) }

function show() {
  cancel()
  if (open.value) return
  timer = setTimeout(async () => {
    open.value = true
    await nextTick()
    place()
  }, props.delay)
}

function hide() {
  cancel()
  timer = setTimeout(() => { open.value = false }, 150)
}

function toggle() {            // toque em telas sem hover
  cancel()
  open.value = !open.value
  if (open.value) nextTick(place)
}

function place() {
  const t = trigger.value?.getBoundingClientRect()
  const p = pop.value
  if (!t || !p) return

  const gap = 8, margin = 8
  const pw = p.offsetWidth, ph = p.offsetHeight
  const vw = window.innerWidth, vh = window.innerHeight
  let pl = props.placement

  // inverte o lado se não couber
  if (pl === 'top' && t.top - ph - gap < margin) pl = 'bottom'
  else if (pl === 'bottom' && t.bottom + ph + gap > vh - margin) pl = 'top'
  else if (pl === 'start' && t.left - pw - gap < margin) pl = 'end'
  else if (pl === 'end' && t.right + pw + gap > vw - margin) pl = 'start'

  let top: number, left: number
  if (pl === 'top' || pl === 'bottom') {
    top = pl === 'top' ? t.top - ph - gap : t.bottom + gap
    left = t.left + t.width / 2 - pw / 2
  } else {
    left = pl === 'start' ? t.left - pw - gap : t.right + gap
    top = t.top + t.height / 2 - ph / 2
  }

  pos.left = Math.min(Math.max(margin, left), vw - pw - margin)
  pos.top = Math.min(Math.max(margin, top), vh - ph - margin)
}

watch(open, (v) => {
  const fn = v ? window.addEventListener : window.removeEventListener
  fn('scroll', place, true)
  fn('resize', place)
})

onBeforeUnmount(() => {
  cancel()
  window.removeEventListener('scroll', place, true)
  window.removeEventListener('resize', place)
})
</script>

<template>
  <span
      ref="trigger"
      class="app-hint"
      :class="`text-${variant}`"
      tabindex="0"
      :aria-describedby="open ? id : undefined"
      @mouseenter="show"
      @mouseleave="hide"
      @focus="show"
      @blur="hide"
      @click.stop="toggle"
      @keydown.esc="open = false"
  >
    <i :class="iconClass" />

    <Teleport to="body">
      <div
          v-if="open"
          :id="id"
          ref="pop"
          class="app-hint-popover card shadow-lg"
          role="tooltip"
          :style="{ top: pos.top + 'px', left: pos.left + 'px', width: width + 'px' }"
          @mouseenter="cancel"
          @mouseleave="hide"
          @click.stop
      >
        <div v-if="title" class="card-header py-2" :class="`bg-${variant}-lt`">
          <h4 class="card-title m-0">
            <i :class="`ti ti-${icon}`"></i>
            {{ title }}
          </h4>
        </div>

        <div class="card-body py-2 small">
          <slot><div class="app-hint-message" v-html="html" /></slot>
        </div>

        <div v-if="$slots.footer" class="card-footer py-2 small">
          <slot name="footer" />
        </div>
      </div>
    </Teleport>
  </span>
</template>

<style scoped>
.app-hint {
  display: inline-flex;
  align-items: center;
  cursor: help;
  font-size: 1.1em;
  line-height: 1;
  vertical-align: middle;
  outline: none;
  transition: transform .15s ease;
}
.app-hint:hover,
.app-hint:focus-visible { transform: scale(1.15); }

.app-hint-popover {
  position: fixed;
  z-index: 1090;           /* acima de modais e drawers */
  margin: 0;
  color: var(--tblr-body-color);
}

.app-hint-message { white-space: pre-line; }
</style>