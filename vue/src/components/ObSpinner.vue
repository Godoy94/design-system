<script setup lang="ts">
import { spinner } from "@orbe/tokens";

withDefaults(defineProps<{ size?: "sm" | "md" | "lg"; label?: string }>(), { size: "md", label: "Carregando" });
</script>

<template>
  <span role="status" :class="spinner.wrap">
    <svg viewBox="0 0 24 24" :class="['animate-spin', spinner.size[size]]" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-opacity="0.25" stroke-width="2" />
      <path d="M12 4a8 8 0 0 1 8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    </svg>
    <span class="sr-only">{{ label }}</span>
  </span>
</template>
