<script setup lang="ts">
import { field, joinIds, type Choice } from "@orbe/tokens";
import { computed, useId } from "vue";
import ObIcon from "./ObIcon.vue";

const props = withDefaults(
  defineProps<{
    label: string;
    options: Choice[];
    modelValue?: string;
    placeholder?: string;
    error?: string;
    hint?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    id?: string;
  }>(),
  { modelValue: "", placeholder: "Selecione", disabled: false, required: false },
);

const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const generatedId = useId();
const inputId = computed(() => props.id || generatedId);
const hintId = computed(() => (props.hint ? `${inputId.value}-hint` : undefined));
const errorId = computed(() => (props.error ? `${inputId.value}-error` : undefined));
</script>

<template>
  <div :class="field.wrapper">
    <label :for="inputId" :class="field.label">
      {{ label }}
      <span v-if="required" :class="field.required" aria-hidden="true"> *</span>
    </label>
    <div :class="field.selectWrap">
      <select
        :id="inputId"
        :name="name"
        :class="[field.control, field.select, error ? field.controlError : '']"
        :value="modelValue"
        :disabled="disabled"
        :required="required"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="joinIds(errorId, hintId)"
        @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      >
        <option value="" :disabled="required">{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value" :disabled="option.disabled">
          {{ option.label }}
        </option>
      </select>
      <ObIcon name="chevron-down" :class-name="field.selectIcon" />
    </div>
    <p v-if="error" :id="errorId" :class="field.error" role="alert">{{ error }}</p>
    <p v-if="hint" :id="hintId" :class="field.hint">{{ hint }}</p>
  </div>
</template>
