<script setup lang="ts">
import { formatBRL, services } from '~/data/services'

const selected = ref<string[]>(['site'])
const size = ref<'enxuto' | 'completo' | 'ampliado'>('completo')
const rush = ref(false)

const sizeFactor = {
  enxuto: 1,
  completo: 1.35,
  ampliado: 1.8
}

const estimate = computed(() => {
  const base = services
    .filter((service) => selected.value.includes(service.id))
    .reduce((sum, service) => sum + service.from, 0)
  const withSize = Math.round(base * sizeFactor[size.value])
  const total = rush.value ? Math.round(withSize * 1.2) : withSize
  const weeks = selected.value.includes('loja') ? '5 a 8 semanas' : selected.value.length > 2 ? '4 a 7 semanas' : '3 a 5 semanas'
  return { total, weeks }
})

function toggle(id: string) {
  if (selected.value.includes(id)) {
    selected.value = selected.value.filter((item) => item !== id)
    return
  }
  selected.value = [...selected.value, id]
}

useSeoMeta({
  title: 'Orçamento',
  description: 'Monte uma estimativa de prazo e investimento para o seu projeto.'
})
</script>

<template>
  <section class="page-hero">
    <div class="wrap">
      <p class="kicker">Orçamento</p>
      <h1>Monte uma faixa de investimento antes da conversa.</h1>
      <p class="lead">A conta é uma estimativa de partida. O valor fechado sai depois do diagnóstico e do briefing.</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap estimate">
      <div class="card">
        <h2>O que entra no projeto</h2>
        <label v-for="service in services" :key="service.id" class="check">
          <input
            type="checkbox"
            :checked="selected.includes(service.id)"
            @change="toggle(service.id)"
          />
          <span>
            <strong>{{ service.name }}</strong>
            <span class="muted"> · a partir de {{ formatBRL(service.from) }}</span>
            <br />
            <span class="muted">{{ service.summary }}</span>
          </span>
        </label>

        <label for="size">Tamanho do projeto</label>
        <select id="size" v-model="size">
          <option value="enxuto">Enxuto</option>
          <option value="completo">Completo</option>
          <option value="ampliado">Ampliado</option>
        </select>

        <label class="check">
          <input v-model="rush" type="checkbox" />
          <span>Preciso de um prazo mais curto</span>
        </label>
      </div>

      <aside class="card">
        <p class="kicker">Estimativa</p>
        <p class="price">{{ selected.length ? formatBRL(estimate.total) : 'Escolha um serviço' }}</p>
        <p class="muted">Prazo previsto: {{ selected.length ? estimate.weeks : '—' }}</p>
        <p class="muted">{{ selected.length }} serviço{{ selected.length === 1 ? '' : 's' }} selecionado{{ selected.length === 1 ? '' : 's' }}.</p>
        <div class="actions">
          <NuxtLink class="btn btn-primary" to="/contato">Enviar este pedido</NuxtLink>
        </div>
      </aside>
    </div>
  </section>
</template>
