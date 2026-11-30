<script setup lang="ts">
import { field, type Choice } from "@orbe/tokens";
import { useId } from "vue";

const props = withDefaults(
  defineProps<{
    label: string;
    options: Choice[];
    modelValue?: string;
    name?: string;
    disabled?: boolean;
    error?: string;
  }>(),
  { modelValue: "", disabled: false },
);

const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const generatedName = useId();
</script>

<template>
  <fieldset :class="field.fieldset" :disabled="disabled">
    <legend :class="field.label">{{ label }}</legend>
    <div :class="field.stack">
      <label v-for="option in options" :key="option.value" :class="field.choice" :for="`${name || generatedName}-${option.value}`">
        <span class="relative inline-flex">
          <input
            :id="`${name || generatedName}-${option.value}`"
            type="radio"
            :name="name || generatedName"
            :value="option.value"
            :class="field.srInput"
            :checked="modelValue === option.value"
            :disabled="option.disabled"
            @change="emit('update:modelValue', option.value)"
          />
          <span :class="field.radioBox" aria-hidden="true" />
          <span :class="field.radioDot" aria-hidden="true" />
        </span>
        <span :class="field.choiceLabel">{{ option.label }}</span>
      </label>
    </div>
    <p v-if="error" :class="field.error" role="alert">{{ error }}</p>
  </fieldset>
</template>
