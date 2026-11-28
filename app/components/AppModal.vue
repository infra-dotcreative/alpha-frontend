<script setup lang="ts">
type ModalTheme =
    | 'primary' | 'secondary' | 'success' | 'danger'
    | 'warning' | 'info' | 'dark'

type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'full'

const props = withDefaults(
    defineProps<{
      icon?: string            // ex.: "ti ti-user-plus"
      title: string
      subtitle?: string
      theme?: ModalTheme
      size?: ModalSize
      closeOnBackdrop?: boolean
      closeOnEsc?: boolean
    }>(),
    { theme: 'primary', size: 'md', closeOnBackdrop: false, closeOnEsc: false }
)

const emit = defineEmits<{ open: []; close: [] }>()

// Funciona com v-model (controlado) ou sozinho (estado interno)
const open = defineModel<boolean>({ default: false })

const sizeClasses: Record<ModalSize, string> = {
  sm: 'modal-sm',
  md: '',
  lg: 'modal-lg',
  xl: 'modal-xl',
  xxl: 'modal-xxl',
  full: 'modal-fullscreen',
}

// Mapa explícito (evita montar nomes de classe dinamicamente)
const themeClasses: Record<ModalTheme, { bar: string; icon: string }> = {
  primary:   { bar: 'bg-primary',   icon: 'bg-primary-lt text-primary' },
  secondary: { bar: 'bg-secondary', icon: 'bg-secondary-lt text-secondary' },
  success:   { bar: 'bg-success',   icon: 'bg-success-lt text-success' },
  danger:    { bar: 'bg-danger',    icon: 'bg-danger-lt text-danger' },
  warning:   { bar: 'bg-warning',   icon: 'bg-warning-lt text-warning' },
  info:      { bar: 'bg-info',      icon: 'bg-info-lt text-info' },
  dark:      { bar: 'bg-dark',      icon: 'bg-dark-lt text-dark' },
}

const sizeClass = computed(() => sizeClasses[props.size])
const theme = computed(() => themeClasses[props.theme])

function show() { open.value = true }
function close() { open.value = false }
function toggle() { open.value = !open.value }

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.closeOnEsc) close()
}

watch(open, (isOpen) => {
  if (!import.meta.client) return
  document.body.classList.toggle('modal-open', isOpen)
  if (isOpen) {
    window.addEventListener('keydown', onKeydown)
    emit('open')
  } else {
    window.removeEventListener('keydown', onKeydown)
    emit('close')
  }
})

onBeforeUnmount(() => {
  if (!import.meta.client) return
  document.body.classList.remove('modal-open')
  window.removeEventListener('keydown', onKeydown)
})

defineExpose({ show, close, toggle })
</script>

<template>
  <Teleport to="body">
    <Transition name="app-modal">
      <div v-if="open" class="app-modal-root">
        <div class="modal-backdrop show" />

        <div
            class="modal modal-blur d-block"
            tabindex="-1"
            role="dialog"
            aria-modal="true"
            @mousedown.self="closeOnBackdrop && close()"
        >
          <div
              class="modal-dialog modal-dialog-centered modal-dialog-scrollable"
              :class="sizeClass"
              role="document"
          >
            <div class="modal-content">
              <div class="modal-status" :class="theme.bar" />

              <div class="modal-header">
                <div class="d-flex align-items-center gap-3">
                  <span v-if="icon" class="avatar" :class="theme.icon">
                    <i :class="icon" />
                  </span>
                  <div>
                    <h5 class="modal-title">{{ title }}</h5>
                    <div v-if="subtitle" class="text-secondary small">{{ subtitle }}</div>
                  </div>
                </div>
                <button type="button" class="btn-close" aria-label="Fechar" @click="close" />
              </div>

              <div class="modal-body">
                <slot :close="close" />
              </div>

              <div v-if="$slots.footer" class="modal-footer">
                <slot name="footer" :close="close" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* xxl não existe no Bootstrap/Tabler */
@media (min-width: 1500px) {
  .modal-xxl { --bs-modal-width: 1400px; }
}

.app-modal-enter-active,
.app-modal-leave-active { transition: opacity .2s ease; }
.app-modal-enter-from,
.app-modal-leave-to { opacity: 0; }

.app-modal-enter-active .modal-dialog,
.app-modal-leave-active .modal-dialog { transition: transform .2s ease; }
.app-modal-enter-from .modal-dialog,
.app-modal-leave-to .modal-dialog { transform: translateY(-16px); }
</style>