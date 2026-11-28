<script setup lang="ts">
import CustomersAddFragment from "~/pages/registrations/customers/customersAddFragment.vue";
import CustomersSearchFragment from "~/pages/registrations/customers/customersSearchFragment.vue";

const toast = useToast()

function showToast() {
  toast.show({
    title: 'WhatsApp',
    message: 'A mensagem foi enviada com sucesso.',
    theme: 'green',
    icon: 'brand-whatsapp',
    author: 'WhatsApp',
    date: new Date(),
    showTimer: true
  })
}
</script>

<template>
  <page title="Clientes" icon="ti ti-users" subtitle="Alista todos os clientes cadastrados.">
    <div class="card">
      <div class="card-header bg-secondary-lt py-3">
        <customers-add-fragment />
        <customers-search-fragment />
      </div>
      <div class="table-responsive overflow-hidden m-0">
        <table class="table table-hover-lift table-sortable">
          <thead>
          <tr>
            <th width="50" class="d-none d-lg-table-cell"></th>
            <th width="50" class="d-none d-lg-table-cell"></th>
            <th width="50" class="d-none d-lg-table-cell"></th>
            <th class="th-sortable">Nome</th>
            <th width="150" class="th-sortable">Telefone</th>
            <th width="250" class="d-none d-md-table-cell th-sortable">Email</th>
            <th width="100" class="d-none d-lg-table-cell th-sortable">Status</th>
            <th width="50" class="d-none d-md-table-cell th-sortable">SP</th>
            <th width="50" class="d-none d-md-table-cell th-sortable">CA</th>
          </tr>
          </thead>
          <tbody>
            <tr v-for="(i, index) in 10" :key="index">
              <td class="d-none d-lg-table-cell">
                <nuxt-link to="/registrations/customers/0" class="btn btn-sm btn-info">
                  <i class="ti ti-pencil"></i>
                </nuxt-link>
              </td>
              <td class="d-none d-lg-table-cell">
                <button class="btn btn-sm btn-light" @click="showToast">
                  <i class="ti ti-brand-whatsapp"></i>
                </button>
              </td>
              <td class="d-none d-lg-table-cell">
                <button class="btn btn-sm btn-light">
                  <i class="ti ti-file-plus"></i>
                </button>
              </td>
              <td class="align-middle">
                <nuxt-link to="/registrations/customers/0" class="text-decoration-none">
                  Paulo Pereira
                </nuxt-link>
              </td>
              <td class="align-middle">(21) 97377-3451</td>
              <td class="align-middle d-none d-lg-table-cell text-center">paulo@dotcreative.com.br</td>
              <td class="align-middle d-none d-lg-table-cell text-center">
                <small class="alert alert-success p-1 m-0">
                  ATIVO
                </small>
              </td>
              <td class="align-middle d-none d-lg-table-cell text-center">
                <h3 class="m-0 p-0">15</h3>
              </td>
              <td class="align-middle d-none d-lg-table-cell text-center">
                <h3 class="m-0 p-0">15</h3>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card-footer d-none d-lg-block">
        <strong>Legenda:</strong>
        <ul class="m-0">
          <li>SF - Serviços futuros</li>
          <li>CA - Cobranças em aberto (a receber)</li>
        </ul>
      </div>
    </div>
  </page>
</template>
