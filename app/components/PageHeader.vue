<script setup lang="ts">
const route = useRoute()
const title = computed(() => route.meta.title as string | undefined)
const pretitle = computed(() => route.meta.pretitle as string | undefined)
</script>

<template>
  <div v-if="title" class="page-header d-print-none">
    <div class="container-fluid">
      <div class="row g-2 align-items-center">
        <div class="col">
          <div v-if="pretitle" class="page-pretitle">{{ pretitle }}</div>
          <h2 class="page-title">{{ title }}</h2>
        </div>

      </div>
    </div>
  </div>
</template>
