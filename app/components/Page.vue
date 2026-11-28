<script setup lang="ts">
const props = defineProps({
  title: { type: String, required: false, default: '' },
  subtitle: { type: String, required: false, default: '' },
  icon:  { type: String, required: false, default: '' }
})

useHead({
  title: 'Atlas :: ' + props.title
})

const pageTitle = useState<string>('pageTitle', () => '')
const pageIcon  = useState<string>('pageIcon',  () => '')

// Sincroniza SEMPRE ao montar e quando as props mudarem
watchEffect(() => {
  pageTitle.value = props.title
  pageIcon.value  = props.icon
})
</script>

<template>
<div>
  <div class="mb-3" v-if="title.length > 0">
    <h2 class="p-0 mb-0 text-info">
      <i :class="icon"></i>
      {{ title }}
    </h2>
    <small v-if="subtitle.length > 0">{{ subtitle }}</small>
  </div>

  <slot />
</div>
</template>

<style scoped>

</style>