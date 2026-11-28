<script setup lang="ts">
type DrawerVariant =
    | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'dark' | 'light'
    | 'blue' | 'azure' | 'indigo' | 'purple' | 'pink' | 'red'
    | 'orange' | 'yellow' | 'lime' | 'green' | 'teal' | 'cyan'

const props = withDefaults(
    defineProps<{
      icon?: string
      title?: string
      subtitle?: string
      variant?: DrawerVariant
      side?: 'right' | 'left'
      size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'full'
      closeOnOverlay?: boolean
      closeOnEsc?: boolean
    }>(),
    {
      side: 'right',
      size: 'md',
      closeOnOverlay: false,
      closeOnEsc: false,
      icon: ''
    }
)

// cores claras pedem texto escuro para manter o contraste
const LIGHT_VARIANTS: DrawerVariant[] = ['light', 'yellow', 'lime']

const headerStyle = computed(() =>
    props.variant ? { '--drawer-header-bg': `var(--tblr-${props.variant})` } : undefined
)
const headerIsLight = computed(() => !!props.variant && LIGHT_VARIANTS.includes(props.variant))
const headerTextClass = computed(() => (headerIsLight.value ? 'text-dark' : 'text-white'))
const open = defineModel<boolean>({ default: false })
const emit = defineEmits<{ (e: 'close'): void }>()

const panelRef = ref<HTMLElement | null>(null)

function close() {
  open.value = false
  emit('close')
}

function onOverlayClick() {
  if (props.closeOnOverlay) close()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.closeOnEsc && open.value) close()
}

watch(open, async (isOpen) => {
  if (!import.meta.client) return
  document.body.style.overflow = isOpen ? 'hidden' : ''
  if (isOpen) {
    await nextTick()
    panelRef.value?.focus()
  }
})

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="drawer">
        <div v-if="open" class="app-drawer" :class="`is-${side}`">
          <div class="app-drawer__overlay" @click="onOverlayClick" />

          <aside
              ref="panelRef"
              class="app-drawer__panel"
              :class="`size-${size}`"
              role="dialog"
              aria-modal="true"
              :aria-label="title"
              tabindex="-1"
          >
            <header class="app-drawer__header" :style="headerStyle">
              <slot name="header" :close="close">
                <div class="min-w-0 d-flex">
                  <h1 v-if="icon.length > 0" class="pt-1">
                    <i :class="[headerTextClass, icon, 'me-3']"></i>
                  </h1>

                  <div>
                    <h3 class="app-drawer__title" :class="headerTextClass">{{ title }}</h3>
                    <div v-if="subtitle" class="small" :class="headerTextClass">{{ subtitle }}</div>
                  </div>
                </div>
              </slot>
              <button
                  type="button"
                  class="btn-close pt-5"
                  :class="{ 'btn-close-white': !headerIsLight }"
                  aria-label="Fechar"
                  @click="close"
              />
            </header>
            <div class="app-drawer__body">
              <slot :close="close" />
            </div>

            <footer v-if="$slots.footer" class="app-drawer__footer">
              <slot name="footer" :close="close" />
            </footer>
          </aside>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.app-drawer {
  position: fixed;
  inset: 0;
  z-index: 1050;
  display: flex;
}
.app-drawer.is-right { justify-content: flex-end; }
.app-drawer.is-left { justify-content: flex-start; }

.app-drawer__overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(2px);
}

.app-drawer__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 100%;
  background: var(--tblr-bg-surface, #fff);
  box-shadow: 0 0 40px rgba(15, 23, 42, 0.2);
  outline: none;
}
.size-sm { width: 320px; }
.size-md { width: 420px; }
.size-lg { width: 560px; }
.size-xl { width: 720px; }
@media (max-width: 575.98px) {
  .app-drawer__panel { width: 100%; }
}

.app-drawer__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--tblr-border-color, #e6e7e9);
  background-color: var(--drawer-header-bg, #111f3b); /* antes: #111f3b fixo */
}
.app-drawer__title { margin: 0; font-size: 1.1rem; font-weight: 600; }

.app-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 1.25rem;
}
.app-drawer__footer {
  display: flex;
  justify-content: flex-start;
  gap: .5rem;
  padding: 1rem 1.25rem;
  border-top: 1px solid var(--tblr-border-color, #e6e7e9);
  background: var(--tblr-bg-surface-secondary, #f6f8fb);
}

/* animações */
.drawer-enter-active, .drawer-leave-active { transition: opacity .25s ease; }
.drawer-enter-active .app-drawer__panel,
.drawer-leave-active .app-drawer__panel { transition: transform .3s cubic-bezier(.4, 0, .2, 1); }

.drawer-enter-from, .drawer-leave-to { opacity: 0; }
.is-right.drawer-enter-from .app-drawer__panel,
.is-right.drawer-leave-to .app-drawer__panel { transform: translateX(100%); }
.is-left.drawer-enter-from .app-drawer__panel,
.is-left.drawer-leave-to .app-drawer__panel { transform: translateX(-100%); }

/* tamanhos adicionais */
.size-xl  { width: 720px; }
.size-xxl { width: 960px; }
.size-full { width: 100%; }
</style>