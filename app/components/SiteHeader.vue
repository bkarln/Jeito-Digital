<script setup lang="ts">
import { nav, studio } from '~/data/site'

const open = ref(false)
const route = useRoute()
const baseURL = useRuntimeConfig().app.baseURL

watch(
  () => route.fullPath,
  () => {
    open.value = false
  }
)
</script>

<template>
  <header class="site-header">
    <div class="wrap header-inner">
      <NuxtLink to="/" class="brand">
        <img class="brand-mark" :src="`${baseURL}favicon.svg`" alt="" />
        <span>{{ studio.name }}</span>
      </NuxtLink>
      <button class="menu-btn" type="button" :aria-expanded="open" @click="open = !open">
        Menu
      </button>
      <nav class="nav" :class="{ open }">
        <NuxtLink v-for="item in nav" :key="item.to" :to="item.to">
          {{ item.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
