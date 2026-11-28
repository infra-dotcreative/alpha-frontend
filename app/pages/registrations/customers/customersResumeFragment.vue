<script setup lang="ts">
import ChatMiniFragment from "~/pages/attendance/chatMiniFragment.vue";
import {useCustomerFormEdit} from "~/composables/registrations/useCustomers.ts";

const { customer } = useCustomerFormEdit()

</script>

<template>
  <div>
    <div class="alert alert-danger">
      <strong>Este cliente foi enviado para a lixeira.</strong> <br>
      Não será possível alterar nenhum dado, prestar serviços ou emitir
      cobranças enquanto não for restaurado da lixeira. A exclusão
      definitiva ocorrerá em 10 dias.
    </div>

    <div class="card mb-3">
      <div class="card-header bg-azure d-flex">
        <h4 class="text-white m-0 p-0">Resumo das informações</h4>

        <span class="alert alert-info py-1 px-2 ms-auto m-0">
        <strong>Código:</strong> {{ customer.id }}
      </span>
      </div>
      <div class="card-body">
        <div class="row">
          <div class="col-sm-12 col-md-6 col-lg-4">
            <label>Nome civil ou Razão social:</label>
            <h4 class="m-0 p-0">{{ customer.nameOne }}</h4>
          </div>
          <div class="col-sm-12 col-md-6 col-lg-4">
            <label>Nome social ou Nome fantasia:</label>
            <h4 class="m-0 p-0">{{ customer.nameTwo }}</h4>
          </div>
          <div class="col-sm-6 col-md-4 col-lg-2">
            <label>Telefone principal:</label>
            <h4 class="m-0 p-0">{{ customer.defaultPhone }}</h4>
          </div>
          <div class="col-sm-6 col-md-4 col-lg-2">
            <label>Próximo contato:</label>
            <h4 class="m-0 p-0">{{ customer.nextContact }}</h4>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex">
        <chat-mini-fragment />

        <button class="btn btn-light btn-icon-hover btn-sm ms-3">
          <i class="ti ti-mail-share me-1"></i>
          Enviar e-mail
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>