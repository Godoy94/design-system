<script setup lang="ts">
import { skeletonClasses, type SkeletonVariant } from "@orbe/tokens";
import { computed } from "vue";

const props = withDefaults(defineProps<{ variant?: SkeletonVariant; width?: number | string; height?: number | string }>(), {
  variant: "text",
});
const classes = computed(() => skeletonClasses(props.variant));
</script>

<template>
  <span aria-hidden="true" :class="classes" :style="{ width: width === undefined ? undefined : typeof width === 'number' ? `${width}px` : width, height: height === undefined ? undefined : typeof height === 'number' ? `${height}px` : height }" />
</template>
