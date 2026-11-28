<!-- app/components/ClienteForm.vue -->
<script setup lang="ts">
const showNewCustomer = ref(false)

function apply(close: () => void) {
  close()
}
</script>

<template>
  <div>
    <button class="btn btn-azure me-2 btn-icon-hover" @click="showNewCustomer = true">
      <i class="ti ti-user-plus me-1"></i>
      Cadastrar
    </button>

    <app-drawer
        v-model="showNewCustomer"
        icon="ti ti-user-plus"
        title="Novo cliente"
        subtitle="Informe os dados para cadastro do novo cliente."
        size="md"
        variant="azure"
    >
      <div class="row">
        <div class="col-12">
          <h4 class="text-azure">
            Informações básicas
            <app-hint
                message="Forneça as *informações principais* para o cadastro do cliente."
            />
          </h4>
        </div>
        <div class="col-4 mb-2">
          <label class="form-label">
            Personalidade:
            <required />
          </label>
          <select class="form-select form-select-xs">
            <option value="1">Pessoa física</option>
            <option value="1">Pessoa Jurídica</option>
          </select>
        </div>
        <div class="col-8 mb-2">
          <label class="form-label">
            CPF:
          </label>
          <div class="input-group w-100">
            <input type="text" class="form-control form-control-xs">
            <div class="input-group-append">
              <button class="btn btn-light btn-xs btn-icon-hover" type="button">
                <i class="ti ti-search me-1"></i>
                Pesquisar
              </button>
            </div>
          </div>
        </div>
        <div class="col-12 mb-2">
          <label class="form-label">Nome civil: <required /></label>
          <input type="text" class="form-control form-control-xs">
        </div>
        <div class="col-12 mb-2">
          <label class="form-label">Nome social:</label>
          <input type="text" class="form-control form-control-xs">
        </div>
        <div class="col-12 mb-2">
          <label class="form-label">Email:</label>
          <input type="text" class="form-control form-control-xs">
        </div>

        <div class="col-12">
          <h4 class="text-azure">
            Endereço principal
            <app-hint
                message="É possível cadastrar vários outros endereços. Esse será considerado o padrão/principal."
            />
          </h4>
        </div>
        <div class="col-4 mb-2">
          <label class="form-label">CEP:</label>
          <div class="input-group w-100">
            <input type="text" class="form-control form-control-xs">
            <div class="input-group-append">
              <button class="btn btn-light btn-xs btn-icon-hover" type="button">
                <i class="ti ti-search me-1"></i>
              </button>
            </div>
          </div>
        </div>
        <div class="col-12 mb-2">
          <label class="form-label">Logradouro:</label>
          <input type="text" class="form-control form-control-xs">
        </div>
        <div class="col-12 mb-2">
          <label class="form-label">Bairro:</label>
          <input type="text" class="form-control form-control-xs">
        </div>
        <div class="col-12 mb-2">
          <label class="form-label">Cidade:</label>
          <input type="text" class="form-control form-control-xs">
        </div>
        <div class="col-9 mb-2">
          <label class="form-label">Complemento:</label>
          <input type="text" class="form-control form-control-xs">
        </div>
        <div class="col-3 mb-2">
          <label class="form-label">UF:</label>
          <select class="form-select form-select-xs">
            <option value="SP">SP</option>
          </select>
        </div>

        <div class="col-12">
          <h4 class="text-azure">
            Contato principal
            <app-hint
              message="É possível cadastrar vários outros contatos. Esse será considerado o padrão/principal."
            />
          </h4>
        </div>
        <div class="col-5 mb-2">
          <label class="form-label">Telefone: <required /></label>
          <div class="input-group w-100">
            <input type="text" class="form-control form-control-xs">
            <div class="input-group-append">
              <button class="btn btn-light btn-xs btn-icon-hover" type="button">
                <i class="ti ti-search me-1"></i>
              </button>
            </div>
          </div>
        </div>
        <div class="col-7 mb-2">
          <label class="form-label">Observação:</label>
          <input type="text" class="form-control form-control-xs">
        </div>
        <div class="col-5 mb-2">
          <label class="form-label">Categoria: <required /></label>
          <select class="form-select form-select-xs">
            <option value="0">Selecione</option>
          </select>
        </div>
        <div class="col-7 mb-2">
          <label class="form-label">Agendar próximo contato:</label>
          <input type="datetime-local" class="form-control form-control-xs">
        </div>
      </div>

      <template #footer="{ close }">
        <button class="btn btn-success btn-icon-hover" @click="apply(close)">
          <i class="ti ti-check me-1"></i>
          Salvar
        </button>
        <button class="btn btn-sm ms-auto btn-icon-hover" @click="close">
          <i class="ti ti-x me-1"></i>
          Cancelar
        </button>
      </template>
    </app-drawer>
  </div>
</template>