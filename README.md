# Atlas Frontend

Nuxt 4 + Vue 3 + [Tabler](https://tabler.io).

## Rodando

```bash
npm install
npm run dev
```

## Estrutura

```
app/
├── app.vue                    # <NuxtLayout><NuxtPage /></NuxtLayout>
├── layouts/
│   ├── default.vue            # layout interno (sidebar + header + conteúdo + rodapé)
│   └── auth.vue               # layout público (login)
├── components/
│   ├── AppSidebar.vue         # menu lateral (edite o array `menu`)
│   ├── AppHeader.vue          # barra superior / menu do usuário
│   ├── PageHeader.vue         # título lido de definePageMeta
│   └── AppFooter.vue
├── pages/                     # index, usuarios, configuracoes, login
└── plugins/tabler.client.ts   # JS do Tabler (dropdowns, collapse)
```

## Nova página interna

```vue
<script setup lang="ts">
definePageMeta({ title: 'Minha página', pretitle: 'Seção' })
</script>
<template>
  <div class="card"><div class="card-body">Conteúdo</div></div>
</template>
```

Sem `layout` definido, a página usa `layouts/default.vue`. Para outro layout: `definePageMeta({ layout: 'auth' })`.
