<script setup lang="ts">
import type { ToastItem } from '~/composables/useToast'

const { toasts, remove } = useToast()

// 'brand-whatsapp' -> 'ti ti-brand-whatsapp' | 'ti ti-home' (já completo) -> mantém
function iconClass(icon: string) {
  return icon.includes(' ') ? icon : `ti ti-${icon}`
}

// ---- tempo restante ----
const now = ref(Date.now())
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  timer = setInterval(() => {
    if (toasts.value.some(t => t.showTimer && t.duration > 0)) now.value = Date.now()
  }, 250)
})
onBeforeUnmount(() => clearInterval(timer))

// evita mostrar um segundo a mais quando um toast novo entra
watch(() => toasts.value.length, () => { now.value = Date.now() })

function hasTimer(t: ToastItem) {
  return t.showTimer && t.duration > 0
}
function secondsLeft(t: ToastItem) {
  return Math.max(0, Math.ceil((t.expiresAt - now.value) / 1000))
}

// ---- rodapé (autor + data) ----
function formatDate(d: Date | string | number) {
  const date = d instanceof Date ? d : new Date(d)
  return Number.isNaN(date.getTime())
      ? String(d)
      : date.toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })
}
function footer(t: ToastItem) {
  const parts: string[] = []
  if (t.author) parts.push(t.author)
  if (t.date !== undefined && t.date !== null) parts.push(formatDate(t.date))
  return parts.join(' · ')
}
</script>

<template>
  <Teleport to="body">
    <div class="toast-container position-fixed top-0 end-0 p-3 app-toast-container">
      <TransitionGroup name="app-toast">
        <div
            v-for="t in toasts"
            :key="t.id"
            class="toast show app-toast"
            :style="{ '--app-toast-color': `var(--tblr-${t.theme})` }"
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
        >
          <!-- Com título: marcador + título + tempo no header -->
          <div v-if="t.title" class="toast-header">
            <i v-if="t.icon" :class="[iconClass(t.icon), `text-${t.theme}`, 'me-2', 'fs-3']" />
            <span v-else class="status-dot me-2" :class="`bg-${t.theme}`" />
            <strong class="me-auto">{{ t.title }}</strong>
            <small v-if="hasTimer(t)" class="text-secondary me-2">{{ secondsLeft(t) }}s</small>
            <button type="button" class="btn-close" aria-label="Fechar" @click="remove(t.id)" />
          </div>
          <!-- Barra de tempo restante -->
          <div v-if="hasTimer(t)" class="progress progress-sm rounded-0 d-none">
            <div
                class="progress-bar app-toast-bar"
                :class="`bg-${t.theme}`"
                :style="{ animationDuration: `${t.duration}ms` }"
            />
          </div>

          <div class="toast-body d-flex align-items-start">
            <!-- Sem título: marcador no corpo -->
            <template v-if="!t.title">
              <i v-if="t.icon" :class="[iconClass(t.icon), `text-${t.theme}`, 'me-2', 'fs-3']" />
              <span v-else class="status-dot me-2 mt-1" :class="`bg-${t.theme}`" />
            </template>

            <div class="flex-fill">
              <div v-html="renderInline(t.message)" />
              <div v-if="footer(t)" class="text-secondary small mt-1">{{ footer(t) }}</div>
            </div>

            <template v-if="!t.title">
              <small v-if="hasTimer(t)" class="text-secondary ms-2">{{ secondsLeft(t) }}s</small>
              <button type="button" class="btn-close ms-2" aria-label="Fechar" @click="remove(t.id)" />
            </template>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.app-toast-container { z-index: 1100; }

.app-toast {
  min-width: 300px;
  overflow: hidden;
  border-left: 4px solid var(--app-toast-color, var(--tblr-primary));
}

.app-toast-bar {
  width: 100%;
  animation-name: app-toast-shrink;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
@keyframes app-toast-shrink {
  from { width: 100%; }
  to   { width: 0; }
}

.app-toast-enter-active,
.app-toast-leave-active { transition: all .25s ease; }
.app-toast-enter-from,
.app-toast-leave-to { opacity: 0; transform: translateX(24px); }
</style>