import type { FeedbackVariant } from "@orbe/tokens";
import { uniqueId } from "@orbe/tokens";
import { ref } from "vue";

export interface ToastInput {
  title: string;
  description?: string;
  variant?: FeedbackVariant;
}

export interface ToastRecord extends ToastInput {
  id: string;
}

export const toasts = ref<ToastRecord[]>([]);

export function useToast() {
  function push(input: ToastInput) {
    toasts.value = [...toasts.value, { ...input, id: uniqueId("toast") }];
  }
  function dismiss(id: string) {
    toasts.value = toasts.value.filter((item) => item.id !== id);
  }
  return { toasts, push, dismiss };
}
