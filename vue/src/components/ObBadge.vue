<script setup lang="ts">
import { badgeClasses, type BadgeVariant } from "@orbe/tokens";
import { computed } from "vue";

const props = withDefaults(defineProps<{ label: string; variant?: BadgeVariant }>(), { variant: "neutral" });
const classes = computed(() => badgeClasses(props.variant));
</script>

<template>
  <span :class="classes">{{ label }}</span>
</template>
