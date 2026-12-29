<script setup lang="ts">
import { caseKinds, cases } from '~/data/cases'

const filter = ref<(typeof caseKinds)[number]['id']>('todos')
const visible = computed(() =>
  filter.value === 'todos' ? cases : cases.filter((item) => item.kind === filter.value)
)

useSeoMeta({
  title: 'Trabalhos',
  description: 'Casos da Jeito Digital em site, loja, identidade e presença local.'
})
</script>

<template>
  <section class="page-hero">
    <div class="wrap">
      <p class="kicker">Trabalhos</p>
      <h1>Projetos com recorte de bairro, ofício e rotina.</h1>
      <p class="lead">Filtre pelo tipo de entrega e abra o caso para ver o problema, o trabalho e o resultado.</p>
      <div class="chip-row">
        <button
          v-for="kind in caseKinds"
          :key="kind.id"
          class="chip"
          :class="{ active: filter === kind.id }"
          type="button"
          @click="filter = kind.id"
        >
          {{ kind.label }}
        </button>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap grid-2">
      <NuxtLink v-for="item in visible" :key="item.slug" class="card case-card" :to="`/trabalhos/${item.slug}`">
        <div class="case-swatch" :style="{ background: item.accent }" />
        <p class="kicker">{{ item.kindLabel }} · {{ item.city }} · {{ item.year }}</p>
        <h2>{{ item.name }}</h2>
        <p class="muted">{{ item.summary }}</p>
      </NuxtLink>
    </div>
  </section>
</template>
