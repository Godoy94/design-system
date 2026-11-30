<script setup lang="ts">
import { buttonClasses, type ButtonSize, type ButtonVariant, type IconName } from "@orbe/tokens";
import { computed } from "vue";
import ObIcon from "./ObIcon.vue";

const props = withDefaults(
  defineProps<{
    label: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    disabled?: boolean;
    icon?: IconName;
    iconPosition?: "start" | "end";
    type?: "button" | "submit" | "reset";
  }>(),
  { variant: "primary", size: "md", loading: false, disabled: false, iconPosition: "start", type: "button" },
);

const emit = defineEmits<{ click: [event: MouseEvent] }>();
const classes = computed(() => buttonClasses({ variant: props.variant, size: props.size }));
const iconClass = computed(() => (props.size === "lg" ? "h-5 w-5 shrink-0" : "h-4 w-4 shrink-0"));
</script>

<template>
  <button :type="type" :class="classes" :disabled="disabled || loading" :aria-busy="loading ? 'true' : undefined" @click="emit('click', $event)">
    <ObIcon v-if="loading" name="spinner" :class-name="iconClass" />
    <ObIcon v-else-if="icon && iconPosition === 'start'" :name="icon" :class-name="iconClass" />
    {{ label }}
    <ObIcon v-if="!loading && icon && iconPosition === 'end'" :name="icon" :class-name="iconClass" />
  </button>
</template>
