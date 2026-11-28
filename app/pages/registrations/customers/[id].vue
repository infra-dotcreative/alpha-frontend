<script setup lang="ts">
import CustomersResumeFragment from "~/pages/registrations/customers/customersResumeFragment.vue";
import CustomersFormFragment from "~/pages/registrations/customers/customersFormFragment.vue";
import AddressesTableFragment from "~/pages/registrations/addresses/addressesTableFragment.vue";
import TelephonesTableFragment from "~/pages/registrations/telephones/telephonesTableFragment.vue";
import ChatResumeFragment from "~/pages/attendance/chatResumeFragment.vue";
</script>

<template>
<page
    title="DotCreative"
    subtitle="Editar cliente"
    icon="ti ti-user-edit"
>
  <div class="row">
    <div class="col-12">
      <customers-resume-fragment />
    </div>
    <div class="col-sm-12 col-md-4 mb-3">
      <customers-form-fragment />
    </div>
    <div class="col-sm-12 col-md-8">
      <div class="mb-3">
        <div class="alert alert-success">
          <i class="ti ti-briefcase"></i>
          Serviço agendado para 23/11/2026 às 14:20 em <strong>Rua Francisco Enes</strong>.
        </div>
        <div class="alert alert-danger">
          <i class="ti ti-cash-banknote-question"></i>
          Esse cliente possui duas cobranças em atraso. Abra a aba "cobranças" para saber mais.
        </div>

        <AppTabs nav-title="Configurações">
          <AppTab title="Endereços" icon="ti ti-map-pin" :badge="2">
            <addresses-table-fragment />
          </AppTab>
          <AppTab title="Telefones" icon="ti ti-phone" :badge="5">
            <telephones-table-fragment />
          </AppTab>
          <AppTab title="Atendimentos" icon="ti ti-messages" :badge="99">
            <chat-resume-fragment />
          </AppTab>
          <AppTab title="Serviços" icon="ti ti-briefcase" :badge="5">
            <chat-resume-fragment />
          </AppTab>
          <AppTab title="Cobranças" icon="ti ti-barcode" :badge="5">
            <chat-resume-fragment />
          </AppTab>
        </AppTabs>
      </div>
    </div>
  </div>
</page>
</template>

<style scoped>

</style>