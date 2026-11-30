<script setup lang="ts">
import { field, joinIds } from "@orbe/tokens";
import { computed, useId } from "vue";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue?: string;
    error?: string;
    hint?: string;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    id?: string;
    rows?: number;
  }>(),
  { modelValue: "", disabled: false, required: false, rows: 4 },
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
    <textarea
      :id="inputId"
      :name="name"
      :rows="rows"
      :class="[field.control, field.textarea, error ? field.controlError : '']"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="joinIds(errorId, hintId)"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <p v-if="error" :id="errorId" :class="field.error" role="alert">{{ error }}</p>
    <p v-if="hint" :id="hintId" :class="field.hint">{{ hint }}</p>
  </div>
</template>
