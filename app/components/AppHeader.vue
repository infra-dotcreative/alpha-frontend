<script setup lang="ts">
import {useUsuario} from "~/composables/registrations/useUsuario.ts";

const { open, toggle } = useSidebar()
const { usuario, iniciais } = useUsuario()
const { sair } = useAuth()
</script>

<template>
  <header class="navbar navbar-expand-md d-none d-lg-flex d-print-none app-topbar">
    <div class="container-fluid">
      <button
        type="button"
        :class="`btn btn-icon-hover btn-sm me-3 ${open? 'btn-light text-secondary': 'btn-secondary text-white'} px-2`"
        aria-label="Alternar menu lateral"
        aria-controls="sidebar-menu"
        :aria-expanded="open"
        @click="toggle"
      >
        <i class="ti ti-chevron-left-pipe me-1" v-if="open"></i>
        <span>MENU</span>
        <i class="ti ti-chevron-right-pipe ms-1" v-if="!open"></i>
      </button>

      <nuxt-link to="/" class="btn btn-sm btn-light btn-icon-hover me-3">
        <i class="ti ti-home me-1"></i>
        <span class="d-none d-lg-inline">INÍCIO</span>
      </nuxt-link>

      <nuxt-link to="/" class="btn btn-sm btn-outline-green btn-icon-hover me-3">
        <i class="ti ti-brand-whatsapp me-1"></i>
        <span class="d-none d-lg-inline">ATENDIMENTO</span>
      </nuxt-link>

      <div class="input-group me-3 w-25">
        <input type="text" class="form-control form-control-sm" placeholder="Pesquise aqui" aria-label="Recipient's username" aria-describedby="basic-addon2">
        <div class="input-group-append">
          <button class="btn btn-light btn-sm btn-icon-hover" type="button">
            <i class="ti ti-search"></i>
          </button>
        </div>
      </div>

      <div class="navbar-nav flex-row order-md-last ms-auto">
        <div class="nav-item dropdown">
          <a href="#" class="nav-link d-flex lh-1 p-0 px-2 app-topbar__user"
             data-bs-toggle="dropdown" aria-label="Abrir menu do usuário">
            <span class="avatar avatar-sm app-topbar__avatar">{{ iniciais }}</span>
            <div class="d-none d-xl-block ps-2">
              <div class="fw-medium">{{ usuario?.nome }}</div>
              <div class="mt-1 small text-secondary">{{ usuario?.email }}</div>
            </div>
          </a>
          <div class="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
            <NuxtLink to="/configuracoes" class="dropdown-item">Configurações</NuxtLink>
            <div class="dropdown-divider" />
            <button type="button" class="dropdown-item" @click="sair">Sair</button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-topbar {
  /* Azuis sóbrios: ajuste para combinar com o sidebar/login */
  --atlas-blue: #3b5b8c;        /* destaque principal */
  --atlas-blue-deep: #1e3a5f;   /* título */
  --atlas-blue-soft: #e8eef6;   /* fundos de hover */

  background: var(--tblr-bg-surface, #fff);
  border-bottom: 1px solid #e3e8ef;
}

.app-topbar__toggle {
  border-radius: 8px;
  color: #64748b;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.app-topbar__toggle:hover {
  background: var(--atlas-blue-soft);
  color: var(--atlas-blue);
}

.app-topbar__brand {
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-decoration: none;
  color: var(--atlas-blue-deep);
}

.app-topbar__user {
  border-radius: 8px;
  padding-block: 0.25rem !important;
  transition: background-color 0.2s ease;
}
.app-topbar__user:hover {
  background: var(--atlas-blue-soft);
}

.app-topbar__avatar {
  background: var(--atlas-blue-soft);
  color: var(--atlas-blue);
  font-weight: 600;
}
</style>