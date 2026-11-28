<script setup lang="ts">
const showModal = ref(false)
</script>

<template>
  <button class="btn btn-primary btn-icon-hover w-100 mb-3" @click="showModal = true">
    <i class="ti ti-bell-plus me-2"></i>
    Criar novo aviso
  </button>

  <app-modal
      v-model="showModal"
      icon="ti ti-bell-plus"
      title="Novo aviso"
      subtitle="Preencha os dados do novo aviso."
      size="sm"
  >

    <template #footer="{ close }">
      <button class="btn btn-primary btn-icon-hover">
        <i class="ti ti-check me-1"></i>
        Salvar
      </button>
      <button class="btn btn-sm btn-icon-hover ms-auto" @click="close">
        <i class="ti ti-x me-1"></i>
        Cancelar
      </button>
    </template>
  </app-modal>
</template>