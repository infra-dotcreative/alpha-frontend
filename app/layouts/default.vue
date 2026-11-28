<script setup lang="ts">
const { open } = useSidebar()
</script>

<template>
  <div class="page" :class="{ 'sidebar-hidden': !open }">
    <AppSidebar />

    <div class="page-wrapper">
      <AppHeader />

      <div class="page-body">
        <div class="container-fluid">
          <slot />
        </div>
      </div>
    </div>

    <app-drawer-host />
    <AppToast />
  </div>
</template>

<style>
@media (min-width: 992px) {
  .page > .navbar-vertical,
  .page > .navbar-vertical ~ .page-wrapper {
    transition: transform 0.2s ease, margin-left 0.2s ease, visibility 0s;
  }

  .page.sidebar-hidden > .navbar-vertical {
    transform: translateX(-100%);
    visibility: hidden;
    transition: transform 0.2s ease, visibility 0s 0.2s; /* some só depois de deslizar */
  }

  .page.sidebar-hidden > .navbar-vertical ~ .page-wrapper {
    margin-left: 0 !important;
    padding-left: 0 !important;
  }
}
</style>