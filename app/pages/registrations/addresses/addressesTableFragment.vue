<script setup lang="ts">

</script>

<template>
  <div>
    <div class="table-responsive overflow-hidden">
      <table class="table table-sortable table-hover-lift">
        <thead>
        <tr>
          <th class="th-sortable">Logradouro</th>
          <th width="20%" class="th-sortable">Bairro</th>
          <th width="20%" class="th-sortable">Cidade</th>
          <th width="10%" class="th-sortable">UF</th>
        </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rua Francisco Enes, 107</td>
            <td>Penha Circular</td>
            <td>Rio de Janeiro</td>
            <td>RJ</td>
          </tr>
          <tr>
            <td>Rua João Romariz, 122</td>
            <td>Ramos</td>
            <td>Rio de Janeiro</td>
            <td>RJ</td>
          </tr>
          <tr>
            <td>Rua Baependi, 300</td>
            <td>Cohab 5</td>
            <td>Carapicuíba</td>
            <td>SP</td>
          </tr>
          <tr>
            <td>Rua Evaristo Salgado, 12</td>
            <td>Santa Catarina</td>
            <td>Taubaté</td>
            <td>SP</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="card-footer p-2">
      <button class="btn btn-azure btn-sm btn-icon-hover">
        <i class="ti ti-plus me-1"></i>
        Cadastrar
      </button>
    </div>
  </div>
</template>

<style scoped>

</style>