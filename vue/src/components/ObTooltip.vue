<script setup lang="ts">
import { tooltipClasses, type Placement } from "@orbe/tokens";
import { ref, useId } from "vue";

withDefaults(defineProps<{ content: string; placement?: Placement }>(), { placement: "top" });
const id = useId();
const open = ref(false);
</script>

<template>
  <span class="relative inline-flex" @mouseenter="open = true" @mouseleave="open = false">
    <span class="inline-flex" tabindex="0" :aria-describedby="open ? id : undefined" @focus="open = true" @blur="open = false" @keydown.esc="open = false">
      <slot />
    </span>
    <span v-if="open" :id="id" role="tooltip" :class="tooltipClasses(placement)">{{ content }}</span>
  </span>
</template>
