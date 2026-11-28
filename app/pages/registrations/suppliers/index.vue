<script setup lang="ts">

</script>

<template>
  <page title="Fornecedores" icon="ti ti-users" subtitle="Gerencie todos os fornecedores de produtos e serviços da sua empresa.">
    <div class="card">
      <div class="card-header bg-secondary-lt py-3">
        <button class="btn btn-azure me-2 btn-icon-hover">
          <i class="ti ti-user-plus me-1"></i>
          Cadastrar
        </button>
        <button class="btn btn-light btn-sm me-2 btn-icon-hover">
          <i class="ti ti-search me-1"></i>
          <span class="d-none d-md-block">Pesquisar</span>
        </button>
        <button class="btn btn-light btn-sm me-2 btn-icon-hover">
          <i class="ti ti-printer me-1"></i>
          <span class="d-none d-md-block">Imprimir</span>
        </button>
      </div>
      <div class="table-responsive overflow-hidden m-0">
        <table class="table table-hover-lift">
          <thead>
          <tr>
            <th class="w-5"></th>
            <th class="w-5"></th>
            <th class="w-5"></th>
            <th class="w-10">Nome</th>
            <th class="w-10">Telefone</th>
            <th class="w-10">Email</th>
          </tr>
          </thead>
          <tbody>
            <tr v-for="(i, index) in 10" :key="index">
              <td>
                <button class="btn btn-sm btn-info">
                  <i class="ti ti-pencil"></i>
                </button>
              </td>
              <td>
                <button class="btn btn-sm btn-light">
                  <i class="ti ti-brand-whatsapp"></i>
                </button>
              </td>
              <td>
                <button class="btn btn-sm btn-light">
                  <i class="ti ti-file-plus"></i>
                </button>
              </td>
              <td class="align-middle">Paulo Pereira</td>
              <td class="align-middle">(21) 97377-3451</td>
              <td class="align-middle">paulo@dotcreative.com.br</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </page>
</template>
