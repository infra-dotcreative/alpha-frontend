<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'tabs' | 'pills'   // só no modo horizontal
  card?: boolean
  fill?: boolean               // só no modo horizontal
  vertical?: boolean
  navTitle?: string            // só no modo vertical
  navCols?: number             // largura do menu (1 a 12), só no modo vertical
  collapsible?: boolean        // mostra o botão de recolher (vertical)
}>(), { variant: 'tabs', card: true, navCols: 3, collapsible: true })

const model = defineModel<string>()
const collapsed = defineModel<boolean>('collapsed', { default: false })

const tabs = shallowReactive<{ id: string; props: any }[]>([])

const active = computed(
    () => model.value ?? tabs.find(t => !t.props.disabled)?.id
)

provide('app-tabs', {
  active,
  register: (entry: { id: string; props: any }) => tabs.push(entry),
  unregister: (id: string) => {
    const i = tabs.findIndex(t => t.id === id)
    if (i >= 0) tabs.splice(i, 1)
  },
})

function select(t: { id: string; props: any }) {
  if (!t.props.disabled) model.value = t.id
}

/* ---- modo compacto (vertical): botão OU tela muito pequena ---- */
const isXs = ref(false)
let mq: MediaQueryList | null = null
const onMqChange = (e: MediaQueryList | MediaQueryListEvent) => { isXs.value = e.matches }

onMounted(() => {
  mq = window.matchMedia('(max-width: 575.98px)')
  onMqChange(mq)
  mq.addEventListener('change', onMqChange)
})
onBeforeUnmount(() => mq?.removeEventListener('change', onMqChange))

const compact = computed(() => props.vertical && (collapsed.value || isXs.value))
const navBasis = computed(() => `${(props.navCols / 12) * 100}%`)
const showNavHeader = computed(() => !!props.navTitle || (props.collapsible && !isXs.value))
const initial = (title: string) => (title || '?').trim().charAt(0).toUpperCase()
</script>

<template>
  <!-- ========== VERTICAL ========== -->
  <div v-if="vertical" :class="{ card }">
    <div class="d-flex">
      <div
          class="tabs-v-nav flex-shrink-0 border-end"
          :style="{
          flexBasis: compact ? '3.5rem' : navBasis,
          minWidth: compact ? '3.5rem' : '10rem',
        }"
      >
        <div :class="card ? (compact ? 'card-body px-2' : 'card-body') : (compact ? 'pe-2' : 'pe-3')">
          <div
              v-if="showNavHeader"
              class="d-flex align-items-center mb-2"
              :class="{ 'justify-content-center': compact }"
          >
            <h4 v-if="navTitle && !compact" class="subheader mb-0">{{ navTitle }}</h4>
            <button
                v-if="collapsible && !isXs"
                type="button"
                class="btn btn-icon btn-sm btn-ghost-secondary"
                :class="{ 'ms-auto': !compact }"
                :title="collapsed ? 'Expandir menu' : 'Recolher menu'"
                :aria-label="collapsed ? 'Expandir menu' : 'Recolher menu'"
                :aria-expanded="!collapsed"
                @click="collapsed = !collapsed"
            >
              <i :class="collapsed ? 'ti ti-chevrons-right' : 'ti ti-chevrons-left'" />
            </button>
          </div>

          <div class="list-group list-group-transparent" role="tablist">
            <a
                v-for="t in tabs"
                :key="t.id"
                href="#"
                class="list-group-item list-group-item-action d-flex align-items-center position-relative"
                :class="{ active: active === t.id, disabled: t.props.disabled, 'justify-content-center px-0': compact }"
                role="tab"
                :aria-selected="active === t.id"
                :aria-label="t.props.title"
                :title="compact ? t.props.title : undefined"
                @click.prevent="select(t)"
            >
              <i v-if="t.props.icon" :class="[t.props.icon, { 'me-2': !compact }]" />
              <span v-else-if="compact" class="fw-bold">{{ initial(t.props.title) }}</span>
              <span v-if="!compact" class="text-truncate">{{ t.props.title }}</span>
              <span
                  v-if="t.props.badge !== undefined"
                  class="badge bg-blue-lt"
                  :class="compact ? 'position-absolute top-0 end-0 mt-1 me-1' : 'ms-auto'"
              >
                {{ t.props.badge }}
              </span>
            </a>
          </div>
        </div>
      </div>

      <div class="tabs-v-content">
        <div :class="{ 'card-body': card }">
          <div class="tab-content p-0">
            <slot />
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ========== HORIZONTAL ========== -->
  <div v-else :class="{ card }">
    <div :class="{ 'card-header': card }">
      <ul
          class="nav"
          :class="[
          variant === 'pills' ? 'nav-pills' : 'nav-tabs',
          { 'card-header-tabs': card && variant === 'tabs', 'nav-fill': fill },
        ]"
          role="tablist"
      >
        <li v-for="t in tabs" :key="t.id" class="nav-item" role="presentation">
          <a
              href="#"
              class="nav-link"
              :class="{ active: active === t.id, disabled: t.props.disabled }"
              role="tab"
              :aria-selected="active === t.id"
              :aria-label="t.props.title"
              :title="t.props.icon ? t.props.title : undefined"
              @click.prevent="select(t)"
          >
            <i v-if="t.props.icon" :class="t.props.icon" class="me-sm-2" />
            <!-- com ícone: título some em telas < 576px; sem ícone: título sempre visível -->
            <span :class="t.props.icon ? 'd-none d-sm-inline' : ''">{{ t.props.title }}</span>
            <span v-if="t.props.badge !== undefined" class="badge bg-blue-lt ms-1 ms-sm-2">
              {{ t.props.badge }}
            </span>
          </a>
        </li>
      </ul>
    </div>

    <div :class="card ? 'card-body p-0' : 'pt-3'">
      <div class="tab-content p-0">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.tabs-v-nav {
  transition: flex-basis 0.2s ease, min-width 0.2s ease;
}
.tabs-v-content {
  flex: 1 1 0;
  min-width: 0; /* evita o conteúdo estourar a largura */
}

/* sem sublinhado ao passar o mouse, clicar e focar */
.list-group-item,
.list-group-item:hover,
.list-group-item:active,
.list-group-item:focus,
.list-group-item:focus-visible,
.nav-link,
.nav-link:hover,
.nav-link:active,
.nav-link:focus,
.nav-link:focus-visible {
  text-decoration: none;
}
</style>