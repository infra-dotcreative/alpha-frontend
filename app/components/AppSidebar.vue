<script setup lang="ts">
import {useUsuario} from "~/composables/registrations/useUsuario.ts";

const { usuario, iniciais } = useUsuario()
const { sair } = useAuth()

interface MenuLink {
  label: string
  to: string
  icon?: string
}
interface MenuGroup {
  label: string
  icon: string
  children: MenuLink[]
}
type MenuItem = MenuLink | MenuGroup
interface MenuModule {
  label: string
  items: MenuItem[]
}

// Para adicionar recursos, edite apenas esta estrutura:
// módulo -> (link | grupo com links filhos)
const modules: MenuModule[] = [
  {
    label: 'Seg 16/11/2026 - 21:24',
    items: [
      { label: 'Início', to: '/', icon: 'ti-home' },
      {
        label: 'Cadastros',
        icon: 'ti-folders',
        children: [
          { label: 'Clientes', to: '/registrations/customers/' },
          { label: 'Fornecedores', to: '/registrations/suppliers/' },
        ],
      },
      {
        label: 'Central de atendimento',
        icon: 'ti-brand-whatsapp',
        children: [
          { label: 'Caixa postal 1', to: '/cadastros/clientes' },
          { label: 'Caixa postal 2', to: '/cadastros/clientes' },
          { label: 'Adicionar caixa postal', to: '/cadastros/clientes', icon: 'ti-plus' },
        ],
      },
      {
        label: 'Configurações',
        icon: 'ti-settings',
        children: [
          { label: 'Minha empresa', to: '/configuracoes/minha-empresa' },
          { label: 'Funcionários', to: '/registrations/staffs/' },
          { label: 'Permissões de acesso', to: '/registrations/staffs/' },
          { label: 'Meus pagamentos', to: '/registrations/staffs/' },
        ],
      },
      {
        label: 'Financeiro',
        icon: 'ti-brand-cashapp',
        children: [
          { label: 'Cobranças', to: '/financeiro/lancamentos' },
          { label: 'Contas a pagar', to: '/financeiro/contas-a-pagar' },
          { label: 'Contas a receber', to: '/financeiro/contas-a-receber' },
          { label: 'Fluxo de caixa', to: '/financeiro/lancamentos' },
          { label: 'DRE', to: '/financeiro/lancamentos' },
        ],
      },
      {
        label: 'Ordens de serviços',
        icon: 'ti-briefcase',
        children: [
          { label: 'Calendário', to: '/financeiro/contas-a-pagar' },
          { label: 'Painel de acompanhamento', to: '/financeiro/contas-a-pagar' },
          { label: 'Painel de evolução', to: '/financeiro/contas-a-receber' },
        ],
      },
      { label: 'Relatórios', to: '/tools/reports', icon: 'ti-files' },
    ],
  },
]

const route = useRoute()

const isGroup = (item: MenuItem): item is MenuGroup => 'children' in item
const groupKey = (mod: MenuModule, group: MenuGroup) => `${mod.label}/${group.label}`

const isActive = (to: string) =>
  to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(`${to}/`)
const isGroupActive = (group: MenuGroup) => group.children.some((c) => isActive(c.to))

// Estado de abertura de cada grupo; o grupo da rota atual abre automaticamente.
const openGroups = reactive<Record<string, boolean>>({})

function syncOpenGroups() {
  for (const mod of modules)
    for (const item of mod.items)
      if (isGroup(item)) openGroups[groupKey(mod, item)] = isGroupActive(item)
}
syncOpenGroups()
watch(() => route.path, syncOpenGroups)

// Acordeão: ao abrir um grupo, os demais fecham.
const toggle = (key: string) => {
  const willOpen = !openGroups[key]
  for (const k in openGroups) openGroups[k] = false
  openGroups[key] = willOpen
}
</script>

<template>
  <aside class="navbar navbar-vertical navbar-expand-lg atlas-sidebar" data-bs-theme="dark">
    <div class="container-fluid">
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#sidebar-menu"
        aria-controls="sidebar-menu"
        aria-expanded="false"
        aria-label="Abrir menu"
      >
        <span class="navbar-toggler-icon" />
      </button>

      <h1 class="navbar-brand navbar-brand-autodark atlas-brand">
        <NuxtLink to="/" class="atlas-brand-link">
          <span class="atlas-brand-name">άτλας</span>
        </NuxtLink>
      </h1>

      <div id="sidebar-menu" class="collapse navbar-collapse">
        <ul class="navbar-nav pt-lg-3">
          <template v-for="mod in modules" :key="mod.label">
            <!-- Título do módulo -->
            <li class="nav-item">
              <div class="subheader px-3 pt-2 pb-1">{{ mod.label }}</div>
            </li>

            <template v-for="item in mod.items" :key="item.label">
              <!-- Grupo expansível com links filhos -->
              <li v-if="isGroup(item)" class="nav-item dropdown">
                <a
                  href="#"
                  role="button"
                  class="nav-link dropdown-toggle"
                  :class="{ show: openGroups[groupKey(mod, item)], active: isGroupActive(item) }"
                  :aria-expanded="!!openGroups[groupKey(mod, item)]"
                  @click.prevent="toggle(groupKey(mod, item))"
                >
                  <span class="nav-link-icon d-md-none d-lg-inline-block">
                    <i class="ti" :class="item.icon" />
                  </span>
                  <span class="nav-link-title">{{ item.label }}</span>
                </a>

                <div
                  class="sidebar-submenu"
                  :class="{ open: openGroups[groupKey(mod, item)] }"
                >
                  <div class="sidebar-submenu-inner">
                    <div class="dropdown-menu show">
                      <NuxtLink
                        v-for="child in item.children"
                        :key="child.label"
                        :to="child.to"
                        class="dropdown-item"
                        :class="{ active: isActive(child.to) }"
                      >
                        <i v-if="child.icon" class="ti" :class="child.icon" />
                        {{ child.label }}
                      </NuxtLink>
                    </div>
                  </div>
                </div>
              </li>

              <!-- Link simples -->
              <li v-else class="nav-item">
                <NuxtLink :to="item.to" class="nav-link" :class="{ active: isActive(item.to) }">
                  <span v-if="item.icon" class="nav-link-icon d-md-none d-lg-inline-block">
                    <i class="ti" :class="item.icon" />
                  </span>
                  <span class="nav-link-title">{{ item.label }}</span>
                </NuxtLink>
              </li>
            </template>
          </template>
        </ul>

        <!-- Rodapé: ligue aos dados reais do usuário logado -->
        <div class="atlas-user">
          <span class="avatar avatar-sm">{{ iniciais }}</span>
          <div class="atlas-user-info">
            <div class="atlas-user-name">{{ usuario?.nome }}</div>
            <div class="atlas-user-meta">{{ usuario?.empresa }}</div>
          </div>
          <button type="button" class="btn btn-icon btn-sm atlas-user-btn" aria-label="Sair" @click="sair">
            <i class="ti ti-logout" />
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>

<style>
/* ============ Tokens ============ */
.atlas-sidebar {
  --atlas-bg: #0f1b33;          /* azul-marinho sóbrio */
  --atlas-bg-2: #13223f;        /* leve variação para o degradê */
  --atlas-accent: #5b8def;      /* azul discreto para estados ativos */
  --atlas-text: rgba(255, 255, 255, 0.66);
  --atlas-line: rgba(255, 255, 255, 0.1);
}

/* ============ Fundo: degradê quase imperceptível ============ */
.atlas-sidebar {
  --tblr-navbar-bg: transparent;
  background: linear-gradient(180deg, var(--atlas-bg) 0%, var(--atlas-bg-2) 100%);
  border-right: 1px solid rgba(255, 255, 255, 0.05);
}

/* ============ Marca ============ */
.atlas-brand-link {
  color: #fff;
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-decoration: none;
}

/* ============ Itens ============ */
.atlas-sidebar .navbar-nav {
  gap: 1px;
  padding-inline: 0.5rem;
}
.atlas-sidebar .subheader {
  color: rgba(255, 255, 255, 0.4);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
}

.atlas-sidebar .nav-link {
  position: relative;
  padding: 0.5rem 0.7rem;
  border-radius: 0.5rem;
  color: var(--atlas-text);
  transition: background 0.2s ease, color 0.2s ease;
}
.atlas-sidebar .nav-link:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.05);
}
.atlas-sidebar .nav-link-icon {
  opacity: 0.85;
}

/* Ativo: fundo suave + barra fina à esquerda, sem brilho */
.atlas-sidebar .nav-link.active {
  color: #fff;
  background: rgba(91, 141, 239, 0.14);
}
.atlas-sidebar .nav-link.active::before {
  content: '';
  position: absolute;
  left: -0.5rem;
  top: 20%;
  bottom: 20%;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--atlas-accent);
}
.atlas-sidebar .nav-link.active .nav-link-icon {
  opacity: 1;
  color: var(--atlas-accent);
}

/* Setinha do grupo */
.atlas-sidebar .nav-link.dropdown-toggle::after {
  margin-left: auto;
  opacity: 0.5;
  transition: transform 0.25s ease;
}

/* ============ Submenu ============ */
.atlas-sidebar .sidebar-submenu-inner .dropdown-menu {
  position: static;
  display: block;
  min-width: 0;
  margin: 0.1rem 0 0.25rem 1.4rem;
  padding: 0.1rem 0 0.1rem 0.6rem;
  background: transparent;
  border: 0;
  border-left: 1px solid var(--atlas-line);
  box-shadow: none;
}
.atlas-sidebar .dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.38rem 0.7rem;
  border-radius: 0.45rem;
  font-size: 0.875rem;
  color: var(--atlas-text);
  background: transparent;
  transition: background 0.2s ease, color 0.2s ease;
}
.atlas-sidebar .dropdown-item:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.05);
}
.atlas-sidebar .dropdown-item.active {
  color: #fff;
  background: rgba(91, 141, 239, 0.14);
}

/* ============ Animação do acordeão ============ */
.sidebar-submenu {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.25s ease;
}
.sidebar-submenu.open {
  grid-template-rows: 1fr;
}
.sidebar-submenu-inner {
  min-height: 0;
  overflow: hidden;
}
.sidebar-submenu:not(.open) .sidebar-submenu-inner {
  visibility: hidden;
  transition: visibility 0s 0.25s;
}

@media (prefers-reduced-motion: reduce) {
  .sidebar-submenu,
  .atlas-sidebar .nav-link,
  .atlas-sidebar .nav-link.dropdown-toggle::after {
    transition: none;
  }
}

/* ============ Rodapé do usuário ============ */
.atlas-sidebar .navbar-collapse {
  flex-direction: column; /* permite empurrar o rodapé para baixo */
}

.atlas-user {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin: auto 0.5rem 0.75rem; /* "auto" no topo = cola no fim da barra */
  padding: 0.6rem 0.7rem;
  border-radius: 0.75rem;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.atlas-user-info {
  flex: 1;
  min-width: 0;
  line-height: 1.2;
}
.atlas-user-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: #fff;
}
.atlas-user-meta {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.5);
}
.atlas-user-btn {
  color: rgba(255, 255, 255, 0.65);
  background: transparent;
  border: 0;
}
.atlas-user-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
}

/* Logo centralizada com o menu expandido (desktop) */
@media (min-width: 992px) {
  .atlas-sidebar .navbar-brand.atlas-brand {
    align-self: stretch;
    width: 100%;
    margin: 0;
    padding-inline: 0;
    text-align: center;
  }
  .atlas-sidebar .atlas-brand-link {
    display: flex;
    justify-content: center;
    width: 100%;
  }
}

.atlas-sidebar .atlas-brand-link,
.atlas-sidebar .atlas-brand-link:hover,
.atlas-sidebar .atlas-brand-link:focus {
  text-decoration: none;
}
</style>