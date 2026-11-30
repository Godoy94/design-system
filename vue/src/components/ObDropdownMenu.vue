<script setup lang="ts">
import { dropdown, nextEnabledIndex, type MenuItem } from "@orbe/tokens";
import { nextTick, onBeforeUnmount, ref, watch } from "vue";
import ObButton from "./ObButton.vue";
import ObIcon from "./ObIcon.vue";

const props = defineProps<{ label: string; items: MenuItem[] }>();
const emit = defineEmits<{ select: [item: MenuItem] }>();
const open = ref(false);
const active = ref(0);
const root = ref<HTMLElement | null>(null);
const trigger = ref<{ $el: HTMLButtonElement } | null>(null);
const itemRefs = ref<Array<HTMLButtonElement | null>>([]);

function close() {
  open.value = false;
  trigger.value?.$el?.focus();
}

function onPointerDown(event: MouseEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false;
}

watch(open, async (isOpen) => {
  document.removeEventListener("mousedown", onPointerDown);
  if (!isOpen) return;
  const first = props.items.findIndex((item) => !item.disabled);
  active.value = first < 0 ? 0 : first;
  document.addEventListener("mousedown", onPointerDown);
  await nextTick();
  itemRefs.value[active.value]?.focus();
});

watch(active, async () => {
  if (!open.value) return;
  await nextTick();
  itemRefs.value[active.value]?.focus();
});

onBeforeUnmount(() => document.removeEventListener("mousedown", onPointerDown));

function onMenuKeyDown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    close();
    return;
  }
  const next = nextEnabledIndex(props.items, active.value, event.key);
  if (next === null) return;
  event.preventDefault();
  active.value = next;
}

function choose(item: MenuItem) {
  if (item.disabled) return;
  emit("select", item);
  close();
}
</script>

<template>
  <div ref="root" :class="dropdown.root">
    <ObButton
      ref="trigger"
      :label="label"
      variant="outline"
      icon="chevron-down"
      icon-position="end"
      aria-haspopup="menu"
      :aria-expanded="open"
      @click="open = !open"
    />
    <div v-if="open" role="menu" :aria-label="label" :class="dropdown.menu" @keydown="onMenuKeyDown">
      <button
        v-for="(item, index) in items"
        :key="item.id"
        :ref="(node) => (itemRefs[index] = node as HTMLButtonElement | null)"
        type="button"
        role="menuitem"
        :disabled="item.disabled"
        :class="[dropdown.item, item.danger ? dropdown.itemDanger : '']"
        @click="choose(item)"
      >
        <ObIcon v-if="item.icon" :name="item.icon" />
        {{ item.label }}
      </button>
    </div>
  </div>
</template>
