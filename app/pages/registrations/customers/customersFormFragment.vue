<script setup lang="ts">
import CustomersTrashFragment from "~/pages/registrations/customers/customersTrashFragment.vue";
import {useCustomerFormEdit} from "~/composables/registrations/useCustomers.ts";

const { customer } = useCustomerFormEdit()

</script>

<template>
  <div class="card">
    <div class="card-header p-3 bg-light">
      <h5 class="m-0 p-0">Principais dados do cliente</h5>
    </div>
    <div class="card-body">
      <div class="row">
        <div class="col-6 mb-3">
          <label>Personalidade:</label>
          <select v-model="customer.personality" class="form-control form-control-sm">
            <option value="1">Pessoa física</option>
            <option value="2">Pessoa jurídica</option>
          </select>
        </div>
        <div class="col-6">
          <label>{{ customer.personality === 1? 'CPF': 'CNPJ'}}:</label>
          <input type="text" class="form-control form-control-sm" v-model="customer.document">
        </div>
        <div class="col-12 mb-3">
          <label>{{ customer.personality === 1? 'Nome civil': 'Razão social'}}:</label>
          <input type="text" class="form-control form-control-sm" v-model="customer.nameOne">
        </div>
        <div class="col-12 mb-3">
          <label>Nome {{ customer.personality === 1? 'social': 'fantasia'}}:</label>
          <input type="text" class="form-control form-control-sm" v-model="customer.nameTwo">
        </div>
        <div class="col-12 mb-0">
          <label>E-mail:</label>
          <input type="email" class="form-control form-control-sm" v-model="customer.email">
        </div>
      </div>
    </div>
    <div class="card-footer d-flex">
      <button class="btn btn-azure btn-icon-hover">
        <i class="ti ti-check me-1"></i>
        Salvar
      </button>

      <customers-trash-fragment />

    </div>
  </div>
</template>

<style scoped>

</style>