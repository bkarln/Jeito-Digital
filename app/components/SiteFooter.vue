<script setup lang="ts">
import { studio } from '~/data/site'
</script>

<template>
  <footer class="footer">
    <div class="wrap footer-inner">
      <div>
        <strong>{{ studio.name }}</strong>
        <p>{{ studio.tagline }} · {{ studio.city }}</p>
      </div>
      <div>
        <p>{{ studio.email }}<br />{{ studio.phone }}</p>
      </div>
    </div>
  </footer>
</template>
