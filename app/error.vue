<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <div>
    <SiteHeader />
    <section class="page-hero">
      <div class="wrap">
        <p class="kicker">Página não encontrada</p>
        <h1>Esse endereço não existe no site.</h1>
        <p class="lead">Volte ao início ou abra o diagnóstico para ver o próximo passo do seu negócio.</p>
        <div class="actions">
          <NuxtLink class="btn btn-primary" to="/">Ir ao início</NuxtLink>
          <NuxtLink class="btn btn-ghost" to="/diagnostico">Fazer o diagnóstico</NuxtLink>
        </div>
      </div>
    </section>
    <SiteFooter />
  </div>
</template>
