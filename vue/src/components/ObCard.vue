<script setup lang="ts">
import { card } from "@orbe/tokens";
</script>

<template>
  <section :class="card.root">
    <div v-if="$slots.title || $slots.description" :class="card.header">
      <h3 v-if="$slots.title" :class="card.title"><slot name="title" /></h3>
      <p v-if="$slots.description" :class="card.description"><slot name="description" /></p>
    </div>
    <div :class="card.body"><slot /></div>
    <div v-if="$slots.footer" :class="card.footer"><slot name="footer" /></div>
  </section>
</template>
