<script setup lang="ts">

</script>

<template>
  <div>
    <div class="row">
      <div class="col" v-for="(i, index) in 5" :key="index">
        <div :class="`card ${i === 3? 'bg-azure': 'bg-light'}`">
          <div class="card-body text-center">
            <small :class="`${i === 3? 'text-white': 'text-muted'}`">Seg</small>
            <h1 :class="`${i === 3? 'text-white': 'text-muted'}`">30</h1>
            <span class="text-white">
              <i class="ti ti-point"></i>
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="row mt-3">
      <div class="col-6">
        <span class="text-uppercase strong text-muted">26 de novembro</span>
      </div>
      <div class="col-6 text-end">
        <span class="text-muted">5 compromissos</span>
      </div>
    </div>

    <div>
      <div
          v-for="(i, index) in 5"
          :key="index"
          class="alert alert-info border-start border-top-0 border-end-0 border-bottom-0 border-5 border-azure mb-0 mt-3">
        <div class="row">
          <div class="col-2 d-flex justify-content-center align-items-center">
            <h2 class="m-0">14:00</h2>
          </div>
          <div class="col-9">
            <h5 class="m-0">Reunião de equipe</h5>
            <small class="m-0">Reunião de equipe</small>
          </div>
          <div class="col-1 d-flex justify-content-center align-items-center">
            <i class="ti ti-arrow-right"></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>