<script setup lang="ts">
import { bindFocusTrap, modal } from "@orbe/tokens";
import { nextTick, onBeforeUnmount, ref, useId, watch } from "vue";
import ObIcon from "./ObIcon.vue";

const props = defineProps<{ open: boolean; title: string; description?: string }>();
const emit = defineEmits<{ "update:open": [value: boolean] }>();
const titleId = useId();
const descriptionId = useId();
const panel = ref<HTMLElement | null>(null);
let cleanup: (() => void) | null = null;

function release() {
  cleanup?.();
  cleanup = null;
}

watch(
  () => props.open,
  async (open) => {
    release();
    if (!open) return;
    await nextTick();
    if (panel.value) cleanup = bindFocusTrap(panel.value, () => emit("update:open", false));
  },
  { immediate: true },
);

onBeforeUnmount(release);
</script>

<template>
  <div v-if="open" :class="modal.root">
    <div :class="modal.backdrop" @click="emit('update:open', false)" />
    <div
      ref="panel"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="titleId"
      :aria-describedby="description ? descriptionId : undefined"
      tabindex="-1"
      :class="modal.panel"
    >
      <h2 :id="titleId" :class="modal.title">{{ title }}</h2>
      <p v-if="description" :id="descriptionId" :class="modal.description">{{ description }}</p>
      <div :class="modal.body"><slot /></div>
      <div v-if="$slots.footer" :class="modal.footer"><slot name="footer" /></div>
      <button type="button" :class="modal.close" aria-label="Fechar" @click="emit('update:open', false)">
        <ObIcon name="close" />
      </button>
    </div>
  </div>
</template>
