<script setup lang="ts">
import { alert, alertClasses, type FeedbackVariant, type IconName } from "@orbe/tokens";
import { computed } from "vue";
import ObIcon from "./ObIcon.vue";

const props = withDefaults(
  defineProps<{ title: string; variant?: FeedbackVariant; dismissible?: boolean }>(),
  { variant: "info", dismissible: false },
);

const emit = defineEmits<{ dismiss: [] }>();
const icons: Record<FeedbackVariant, IconName> = { info: "info", success: "success", warning: "alert", danger: "alert" };
const classes = computed(() => alertClasses(props.variant));
const role = computed(() => (props.variant === "danger" || props.variant === "warning" ? "alert" : "status"));
</script>

<template>
  <div :role="role" :class="classes">
    <ObIcon :name="icons[variant]" :class-name="alert.icon[variant]" />
    <div class="min-w-0 flex-1">
      <p :class="alert.title">{{ title }}</p>
      <div v-if="$slots.default" :class="alert.body"><slot /></div>
    </div>
    <button v-if="dismissible" type="button" :class="alert.dismiss" aria-label="Fechar alerta" @click="emit('dismiss')">
      <ObIcon name="close" />
    </button>
  </div>
</template>
