<script setup lang="ts">
import { iconPaths, spinnerPath, type IconName } from "@orbe/tokens";

const props = withDefaults(defineProps<{ name: IconName | "spinner"; className?: string }>(), {
  className: "h-4 w-4 shrink-0",
});
</script>

<template>
  <svg v-if="name === 'spinner'" viewBox="0 0 24 24" :class="`animate-spin ${className}`" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-opacity="0.25" stroke-width="2" />
    <path :d="spinnerPath" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>
  <svg
    v-else
    viewBox="0 0 24 24"
    :class="props.className"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="path in iconPaths[name]" :key="path" :d="path" />
  </svg>
</template>
