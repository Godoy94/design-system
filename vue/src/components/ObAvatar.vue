<script setup lang="ts">
import { avatarClasses, initialsFrom, type AvatarSize } from "@orbe/tokens";
import { computed, ref } from "vue";

const props = withDefaults(defineProps<{ alt: string; src?: string; initials?: string; size?: AvatarSize }>(), { size: "md" });
const failed = ref(false);
const letters = computed(() => props.initials || initialsFrom(props.alt));
const showImage = computed(() => Boolean(props.src) && !failed.value);
</script>

<template>
  <span :class="avatarClasses(size)" role="img" :aria-label="alt">
    <img v-if="showImage" :src="src" alt="" class="h-full w-full object-cover" @error="failed = true" />
    <template v-else>{{ letters }}</template>
  </span>
</template>
