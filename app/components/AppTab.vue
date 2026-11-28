<script setup lang="ts">
const props = defineProps<{
  title: string
  icon?: string
  badge?: string | number
  disabled?: boolean
  name?: string   // só necessário se for usar v-model no AppTabs
}>()

const id = props.name ?? useId()
const ctx = inject<any>('app-tabs')

ctx.register({ id, props })
onBeforeUnmount(() => ctx.unregister(id))

const isActive = computed(() => ctx.active.value === id)

// renderiza só na primeira visita (lazy) e depois mantém o estado com v-show
const visited = ref(false)
watch(isActive, v => { if (v) visited.value = true }, { immediate: true })
</script>

<template>
  <div v-if="visited" v-show="isActive" class="tab-pane active show" role="tabpanel">
    <slot />
  </div>
</template>