<script setup lang="ts">
import { field } from "@orbe/tokens";
import { computed, useId } from "vue";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue?: boolean;
    description?: string;
    disabled?: boolean;
    name?: string;
    id?: string;
  }>(),
  { modelValue: false, disabled: false },
);

const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();
const generatedId = useId();
const inputId = computed(() => props.id || generatedId);
const descriptionId = computed(() => (props.description ? `${inputId.value}-desc` : undefined));
</script>

<template>
  <label :class="field.switchRow" :for="inputId">
    <span class="relative inline-flex">
      <input
        :id="inputId"
        :name="name"
        type="checkbox"
        role="switch"
        class="sr-only"
        :checked="modelValue"
        :disabled="disabled"
        :aria-checked="modelValue"
        :aria-describedby="descriptionId"
        @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      />
      <span :class="field.switchTrack" aria-hidden="true">
        <span :class="field.switchThumb" />
      </span>
    </span>
    <span :class="field.choiceLabel">
      {{ label }}
      <span v-if="description" :id="descriptionId" :class="field.choiceDescription">{{ description }}</span>
    </span>
  </label>
</template>
