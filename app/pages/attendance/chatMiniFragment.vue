<script setup lang="ts">
const showSidebar = ref(false)
const filters = reactive({ nome: '', documento: '', status: '' })
const { open, toggle } = useSidebar()

function apply(close: () => void) {
  close()
}

</script>

<template>
  <div>
    <button class="btn btn-green btn-icon-hover" @click="showSidebar = true">
      <i class="ti ti-brand-whatsapp me-1"></i>
      Conversar
    </button>

    <app-drawer
        v-model="showSidebar"
        icon="ti ti-brand-whatsapp"
        title="Paulo Pereira"
        subtitle="(21) 9737-73451"
        size="lg"
        side="right"
        variant="green"
        :close-on-esc="true"
        :close-on-overlay="true"
    >


      <template #footer="{ close }">
        <textarea rows="2" class="form-control form-control-sm w-75" placeholder="Escreva a mensagem aqui"></textarea>
        <button class="btn btn-azure btn-sm btn-icon-hover w-25" @click="apply(close)">
          <i class="ti ti-send"></i>
        </button>
      </template>
    </app-drawer>
  </div>
</template>