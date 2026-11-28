<script setup lang="ts">

import WarningAddModalFragment from "~/pages/tools/warnings/warningAddModalFragment.vue";
</script>

<template>
  <div>
    <warning-add-modal-fragment />

    <div class="alert alert-warning">
      <p>
        Há uma manutenção programada para 20/11/2026 às 23:30.
        Nesse período, o sistema ficará inoperante. A previsão
        de reestabelecimento é de 3 horas.
      </p>
      <small class="text-secondary">20/11/2026 11:00 - Sistema</small>
    </div>

    <div class="alert alert-info">
      <p>
        Sua fatura de novembro de 2026 já está disponível para pagamento.
      </p>
      <small class="text-secondary">20/11/2026 11:00 - Sistema</small>
    </div>
  </div>
</template>

<style scoped>

</style>