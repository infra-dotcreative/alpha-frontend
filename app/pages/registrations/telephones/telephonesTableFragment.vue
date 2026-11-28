<script setup lang="ts">

</script>

<template>
  <div>
    <div class="table-responsive overflow-hidden">
      <table class="table table-sortable table-hover">
        <thead>
        <tr>
          <th width="5%"></th>
          <th width="30%" class="th-sortable">Número</th>
          <th width="30%" class="th-sortable"> Tipo </th>
          <th class="th-sortable">Observação</th>
        </tr>
        </thead>
        <tbody>
        <tr>
          <td>
            <button class="btn btn-sm btn-outline-green btn-icon-hover">
              <i class="ti ti-brand-whatsapp"></i>
            </button>
          </td>
          <td class="align-middle">(21) 97377-3451</td>
          <td class="align-middle">
            <span class="alert alert-success small py-1 px-2 mb-0 me-2">
              Principal
            </span>

            <span class="alert alert-warning small py-1 px-2 m-0">
              Pessoal
            </span>
          </td>
          <td class="align-middle">Telefone principal</td>
        </tr>
        <tr>
          <td>
            <button class="btn btn-sm btn-outline-green btn-icon-hover">
              <i class="ti ti-brand-whatsapp"></i>
            </button>
          </td>
          <td class="align-middle">(21) 99761-6634</td>
          <td class="align-middle">
            <span class="alert alert-warning small py-1 px-2 m-0">
              Pessoal
            </span>
          </td>
          <td class="align-middle">Esposa</td>
        </tr>
        <tr>
          <td></td>
          <td class="align-middle">(21) 9965-6585</td>
          <td class="align-middle">
            <span class="alert alert-info small py-1 px-2 m-0">
              Trabalho
            </span>
          </td>
          <td class="align-middle">Trabalho</td>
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