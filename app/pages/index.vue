<script setup lang="ts">
import OrderTableFragment from "~/pages/services/orders/orderTableFragment.vue";
import WarningHomeFragment from "~/pages/tools/warnings/warningHomeFragment.vue";
import ScheduleHomeFragment from "~/pages/tools/schedule/scheduleHomeFragment.vue";

const stats = [
  { label: 'Usuários online', value: '1', icon: 'ti-users', bg: 'info' },
  { label: 'Novos clientes no mês', value: '156', icon: 'ti-user-plus', bg: 'success' },
  { label: 'Novos serviços no mês', value: '342', icon: 'ti-shopping-cart', bg: 'success' },
  { label: 'Saldo em caixa', value: 'R$ 12.365,00', icon: 'ti-cash-banknote-check', bg: 'success' },
]
</script>

<template>
  <page title="Início" icon="ti ti-home" subtitle="Bem-vindo(a), ao Atlas.">
    <div class="row row-deck row-cards mb-3">
      <div class="col-6 col-md-4 col-xl-2">
        <ActionButton
            to="/registrations/customers/"
            label="Clientes"
            description="Alista todos os clientes cadastrados."
            icon="ti ti-users-search"
        />
      </div>
      <div class="col-6 col-md-4 col-xl-2">
        <ActionButton
            to="/athena"
            label="Atendimento"
            description="Atenda os seus clientes usando WhatsApp."
            icon="ti ti-brand-whatsapp"
        />
      </div>
      <div class="col-6 col-md-4 col-xl-2">
        <ActionButton
            to="/athena"
            label="Calendário"
            description="Suas ordens de serviços organizadas."
            icon="ti ti-calendar-month"
        />
      </div>
      <div class="col-6 col-md-4 col-xl-2">
        <ActionButton
            to="/athena"
            label="A pagar"
            description="Registre todas as despesas aqui."
            icon="ti ti-cash-banknote-minus"
        />
      </div>
      <div class="col-6 col-md-4 col-xl-2">
        <ActionButton
            to="/athena"
            label="A receber"
            description="Controle de contas a receber."
            icon="ti ti-cash-banknote-plus"
        />
      </div>
      <div class="col-6 col-md-4 col-xl-2">
        <ActionButton
            to="/athena"
            label="Cobranças"
            icon="ti ti-cash-banknote-check"
            description="Envie boletos e Pix para seus clientes."
        />
      </div>
    </div>

    <div class="row row-deck row-cards mb-3">
      <div class="col-12 d-block">
        <h3 class="mb-0 p-0 text-blue">Resumo das suas atividades</h3>
        <small>Tenha uma visão geral das atividades na sua empresa e como anda a saúde do seu negócio.</small>
      </div>

      <div v-for="s in stats" :key="s.label" class="col-sm-6 col-lg-3">
        <informative-card
          :label="s.label"
          :icon="s.icon"
          :value="s.value"
          :background="s.bg"
        />
      </div>
    </div>

    <div class="row row-deck row-cards">
      <div class="col-sm-12 col-md-3">
        <div class="card">
          <div class="card-header">
            <h4>Avisos</h4>
            <button class="btn btn-sm btn-light ms-auto">
              <i class="ti ti-settings"></i>
            </button>
          </div>
          <div class="card-body">
            <warning-home-fragment />
          </div>
        </div>
      </div>

      <div class="col-sm-12 col-md-4">
        <div class="card">
          <div class="card-header">
            <div class="d-block">
              <h4 class="m-0 text-secondary">Serviços do dia</h4>
            </div>
            <button class="btn btn-sm btn-light ms-auto">
              <i class="ti ti-settings"></i>
            </button>
          </div>
          <order-table-fragment />
          <div class="card-footer">
            <small>
              Exibindo os serviços a serem executados
              no periodo de 20/11/2026 a 27/11/2026.
            </small>
          </div>
        </div>
      </div>

      <div class="col-sm-12 col-md-5">
        <div class="card">
          <div class="card-header">
            <h4>Agenda da semana</h4>
            <button class="btn btn-sm btn-light ms-auto">
              <i class="ti ti-settings"></i>
            </button>
          </div>
          <div class="card-body">
            <schedule-home-fragment />
          </div>
        </div>
      </div>
    </div>
  </page>

</template>
