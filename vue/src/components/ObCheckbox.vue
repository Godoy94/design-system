<script setup lang="ts">
import { field } from "@orbe/tokens";
import { computed, onMounted, ref, useId, watch } from "vue";
import ObIcon from "./ObIcon.vue";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue?: boolean;
    description?: string;
    disabled?: boolean;
    indeterminate?: boolean;
    name?: string;
    id?: string;
  }>(),
  { modelValue: false, disabled: false, indeterminate: false },
);

const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();
const generatedId = useId();
const inputId = computed(() => props.id || generatedId);
const descriptionId = computed(() => (props.description ? `${inputId.value}-desc` : undefined));
const inputRef = ref<HTMLInputElement | null>(null);

function syncIndeterminate() {
  if (inputRef.value) inputRef.value.indeterminate = props.indeterminate && !props.modelValue;
}

onMounted(syncIndeterminate);
watch(() => [props.indeterminate, props.modelValue], syncIndeterminate);
</script>

<template>
  <label :class="field.choice" :for="inputId">
    <span class="relative inline-flex">
      <input
        :id="inputId"
        ref="inputRef"
        :name="name"
        type="checkbox"
        :class="field.srInput"
        :checked="modelValue"
        :disabled="disabled"
        :aria-checked="indeterminate && !modelValue ? 'mixed' : modelValue"
        :aria-describedby="descriptionId"
        @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      />
      <span :class="field.checkboxBox" aria-hidden="true" />
      <ObIcon name="check" :class-name="field.checkboxMark" />
      <svg viewBox="0 0 24 24" :class="field.checkboxDash" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M6 12h12" stroke-linecap="round" />
      </svg>
    </span>
    <span :class="field.choiceLabel">
      {{ label }}
      <span v-if="description" :id="descriptionId" :class="field.choiceDescription">{{ description }}</span>
    </span>
  </label>
</template>
