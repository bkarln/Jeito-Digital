<script setup lang="ts">
import { formatBRL, services } from '~/data/services'

useSeoMeta({
  title: 'Serviços',
  description: 'Serviços da Jeito Digital: site, loja, identidade, conteúdo e cuidado mensal.'
})
</script>

<template>
  <section class="page-hero">
    <div class="wrap">
      <p class="kicker">Serviços</p>
      <h1>Peças que o dia a dia do negócio realmente usa.</h1>
      <p class="lead">Cada serviço tem faixa de partida. A estimativa final depende do tamanho do projeto.</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap grid-2">
      <article v-for="service in services" :key="service.id" class="card">
        <p class="kicker">{{ service.weeks }}</p>
        <h2>{{ service.name }}</h2>
        <p>{{ service.details }}</p>
        <ul class="list">
          <li v-for="item in service.includes" :key="item">{{ item }}</li>
        </ul>
        <p class="price">a partir de {{ formatBRL(service.from) }}</p>
      </article>
    </div>
    <div class="wrap actions">
      <NuxtLink class="btn btn-primary" to="/orcamento">Montar uma estimativa</NuxtLink>
    </div>
  </section>
</template>
