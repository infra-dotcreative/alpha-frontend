<script setup lang="ts">
const showFilters = ref(false)
const filters = reactive({ nome: '', documento: '', status: '' })

function apply(close: () => void) {
  close()
}
</script>

<template>
  <div>
    <button class="btn btn-light btn-sm me-2 btn-icon-hover" @click="showFilters = true">
      <i class="ti ti-search me-1"></i>
      Pesquisar
    </button>

    <app-drawer
        v-model="showFilters"
        icon="ti ti-search"
        title="Pesquisa"
        subtitle="Informe os dados para pesquisar clientes."
        variant="azure"
        size="md"
    >
      <div class="mb-3">
        <label class="form-label">Nome</label>
        <input v-model="filters.nome" class="form-control">
      </div>
      <div class="mb-3">
        <label class="form-label">CPF/CNPJ</label>
        <input v-model="filters.documento" class="form-control">
      </div>

      <template #footer="{ close }">
        <button class="btn btn-azure btn-icon-hover" @click="apply(close)">
          <i class="ti ti-search me-1"></i>
          Pesquisar
        </button>
        <button class="btn btn-sm btn-icon-hover ms-auto" @click="close">
          <i class="ti ti-x me-1"></i>
          Cancelar
        </button>
      </template>
    </app-drawer>
  </div>
</template>