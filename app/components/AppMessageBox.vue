<script setup lang="ts">
const props = withDefaults(
    defineProps<{
      modelValue: boolean
      title?: string
      subtitle?: string
      message?: string
      okText?: string
      cancelText?: string
      showCancel?: boolean
      okVariant?: 'primary' | 'danger' | 'success' | 'warning'
      size?: 'sm' | 'md' | 'lg'
      closeOnBackdrop?: boolean
    }>(),
    {
      okText: 'OK',
      cancelText: 'Cancelar',
      showCancel: true,
      okVariant: 'primary',
      size: 'sm',
      closeOnBackdrop: true,
    },
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  ok: []
  cancel: []
}>()

const close = () => emit('update:modelValue', false)
const onOk = () => { emit('ok'); close() }
const onCancel = () => { emit('cancel'); close() }
const onBackdrop = () => { if (props.closeOnBackdrop) onCancel() }

const sizeClass = computed(() => ({
  'modal-sm': props.size === 'sm',
  'modal-lg': props.size === 'lg',
}))

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') onCancel()
}

watch(
    () => props.modelValue,
    (open) => {
      document.body.classList.toggle('modal-open', open)
      if (open) window.addEventListener('keydown', onKeydown)
      else window.removeEventListener('keydown', onKeydown)
    },
)

onBeforeUnmount(() => {
  document.body.classList.remove('modal-open')
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="msgbox">
        <div v-if="modelValue">
          <div class="modal-backdrop fade show" />

          <div
              class="modal modal-blur fade show d-block"
              tabindex="-1"
              role="dialog"
              aria-modal="true"
              @click.self="onBackdrop"
          >
            <div class="modal-dialog modal-dialog-centered" :class="sizeClass" role="document">
              <div class="modal-content">
                <div :class="`modal-header bg-${ okVariant }`">
                  <div>
                    <h5 class="modal-title text-white">{{ title }}</h5>
                    <div v-if="subtitle" class="small text-white">{{ subtitle }}</div>
                  </div>
                  <button type="button" class="btn-close text-white mt-2" aria-label="Fechar" @click="onCancel" />
                </div>

                <div class="modal-body">
                  <slot> <div v-html="renderInline(message)" /> </slot>
                </div>

                <div class="modal-footer">
                  <slot name="footer" :ok="onOk" :cancel="onCancel">
                    <button type="button" class="btn" :class="`btn-${okVariant}`" @click="onOk">
                      {{ okText }}
                    </button>

                    <button v-if="showCancel" type="button" class="btn btn-light btn-sm ms-auto" @click="onCancel">
                      {{ cancelText }}
                    </button>
                  </slot>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.msgbox-enter-active,
.msgbox-leave-active {
  transition: opacity 0.15s ease;
}
.msgbox-enter-from,
.msgbox-leave-to {
  opacity: 0;
}
</style>