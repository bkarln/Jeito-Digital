<script setup lang="ts">
import { cases } from '~/data/cases'
import { services } from '~/data/services'

useSeoMeta({
  title: 'Início',
  description: 'Estúdio Jeito Digital: sites, identidade e presença local para pequenos negócios.'
})
</script>

<template>
  <section class="hero">
    <div class="wrap hero-grid">
      <div>
        <p class="kicker">Estúdio de presença digital</p>
        <h1>O negócio aparece do jeito que ele realmente é.</h1>
        <p class="lead">
          A Jeito Digital organiza site, marca e contato para padarias, clínicas, ateliês e oficinas
          que já têm clientela e ainda perdem gente no caminho até a conversa.
        </p>
        <div class="actions">
          <NuxtLink class="btn btn-primary" to="/diagnostico">Fazer o diagnóstico</NuxtLink>
          <NuxtLink class="btn btn-ghost" to="/trabalhos">Ver trabalhos</NuxtLink>
        </div>
      </div>
      <aside class="panel hero-card">
        <p class="kicker">Por onde começar</p>
        <h2>Três passos curtos</h2>
        <p class="muted">Responda o diagnóstico, veja a recomendação e monte uma estimativa sem criar conta.</p>
        <div class="stat-row">
          <div class="stat">
            <strong>8</strong>
            perguntas
          </div>
          <div class="stat">
            <strong>4</strong>
            áreas
          </div>
          <div class="stat">
            <strong>3</strong>
            passos
          </div>
        </div>
      </aside>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="kicker">Serviços</p>
      <h2>O que o estúdio entrega</h2>
      <div class="grid-3">
        <article v-for="service in services.slice(0, 3)" :key="service.id" class="card">
          <h3>{{ service.name }}</h3>
          <p class="muted">{{ service.summary }}</p>
        </article>
      </div>
      <div class="actions">
        <NuxtLink class="btn btn-ghost" to="/servicos">Ver todos os serviços</NuxtLink>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <p class="kicker">Trabalhos</p>
      <h2>Casas que já tinham nome e precisavam de presença</h2>
      <div class="grid-2">
        <NuxtLink v-for="item in cases.slice(0, 2)" :key="item.slug" class="card case-card" :to="`/trabalhos/${item.slug}`">
          <div class="case-swatch" :style="{ background: item.accent }" />
          <p class="kicker">{{ item.kindLabel }} · {{ item.city }}</p>
          <h3>{{ item.name }}</h3>
          <p class="muted">{{ item.summary }}</p>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
