<script setup lang="ts">
const showDelete = ref(false)
const toast = useToast()

const excluir = () => {
  toast.show({
    title: 'Exclusão de registro',
    message: 'O cliente *Paulo Pedreira* foi enviado para a lixeira.',
    theme: 'danger',
    icon: 'x',
    author: 'Sistema',
    date: new Date(),
  })
}
</script>

<template>
<div class="ms-auto">
  <button
      class="btn btn-outline-danger btn-icon-hover ms-auto"
      @click="showDelete = true"
  >
    <i class="ti ti-trash me-1"></i>
    Enviar para a lixeira
  </button>

  <app-message-box
      v-model="showDelete"
      title="Excluir cliente"
      subtitle="Você tem 30 dias para desfazer essa ação."
      message="Deseja realmente enviar este cliente para a lixeira? Todos os dados também serão excluídos, incluindo as ordens de serviço. *Após 30 dias, a ação será irreversível.*"
      ok-text="Excluir"
      ok-variant="danger"
      size="md"
      @ok="excluir"
  />
</div>
</template>

<style scoped>

</style>