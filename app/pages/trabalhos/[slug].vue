<script setup lang="ts">
import { cases } from '~/data/cases'

const route = useRoute()
const item = computed(() => cases.find((entry) => entry.slug === route.params.slug))

if (!item.value) {
  throw createError({ statusCode: 404, statusMessage: 'Trabalho não encontrado' })
}

useSeoMeta({
  title: item.value.name,
  description: item.value.summary
})
</script>

<template>
  <section v-if="item" class="page-hero">
    <div class="wrap split">
      <div>
        <p class="kicker">{{ item.kindLabel }} · {{ item.city }} · {{ item.year }}</p>
        <h1>{{ item.name }}</h1>
        <p class="lead">{{ item.summary }}</p>
        <div class="actions">
          <NuxtLink class="btn btn-ghost" to="/trabalhos">Voltar aos trabalhos</NuxtLink>
          <NuxtLink class="btn btn-primary" to="/contato">Falar sobre um caso parecido</NuxtLink>
        </div>
      </div>
      <div class="case-swatch" :style="{ background: item.accent, height: '240px' }" />
    </div>
  </section>

  <section v-if="item" class="section">
    <div class="wrap grid-3">
      <article class="card">
        <h2>O problema</h2>
        <p class="muted">{{ item.challenge }}</p>
      </article>
      <article class="card">
        <h2>O trabalho</h2>
        <p class="muted">{{ item.work }}</p>
      </article>
      <article class="card">
        <h2>O resultado</h2>
        <p class="muted">{{ item.result }}</p>
      </article>
    </div>
    <div class="wrap" style="margin-top: 1.2rem">
      <p class="muted">Serviços: {{ item.services.join(' · ') }}</p>
    </div>
  </section>
</template>
