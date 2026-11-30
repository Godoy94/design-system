<script setup lang="ts">
import { tabKeyDelta, tabs, type TabItem } from "@orbe/tokens";
import { computed, ref, useId } from "vue";

const props = defineProps<{ items: TabItem[]; modelValue?: string }>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const baseId = useId();
const fallback = props.items.find((item) => !item.disabled)?.id ?? props.items[0]?.id ?? "";
const inner = ref(props.modelValue ?? fallback);
const current = computed(() => props.modelValue ?? inner.value);
const enabled = computed(() => props.items.filter((item) => !item.disabled));

function select(id: string) {
  if (props.modelValue === undefined) inner.value = id;
  emit("update:modelValue", id);
}

function onKeyDown(event: KeyboardEvent) {
  const delta = tabKeyDelta(event.key);
  if (delta === null || enabled.value.length === 0) return;
  const index = Math.max(0, enabled.value.findIndex((item) => item.id === current.value));
  const next = delta === "start" ? 0 : delta === "end" ? enabled.value.length - 1 : (index + delta + enabled.value.length) % enabled.value.length;
  const item = enabled.value[next];
  if (!item) return;
  event.preventDefault();
  select(item.id);
  document.getElementById(`${baseId}-tab-${item.id}`)?.focus();
}
</script>

<template>
  <div>
    <div role="tablist" aria-orientation="horizontal" :class="tabs.list" @keydown="onKeyDown">
      <button
        v-for="item in items"
        :id="`${baseId}-tab-${item.id}`"
        :key="item.id"
        type="button"
        role="tab"
        :aria-selected="item.id === current"
        :aria-controls="`${baseId}-panel-${item.id}`"
        :tabindex="item.id === current ? 0 : -1"
        :disabled="item.disabled"
        :class="[tabs.tab, item.id === current ? tabs.tabActive : '']"
        @click="select(item.id)"
      >
        {{ item.label }}
      </button>
    </div>
    <div
      v-for="item in items"
      v-show="item.id === current"
      :id="`${baseId}-panel-${item.id}`"
      :key="`${item.id}-panel`"
      role="tabpanel"
      :aria-labelledby="`${baseId}-tab-${item.id}`"
      tabindex="0"
      :class="tabs.panel"
      :hidden="item.id === current ? undefined : true"
    >
      {{ item.content }}
    </div>
  </div>
</template>
