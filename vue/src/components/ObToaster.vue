<script setup lang="ts">
import { toast } from "@orbe/tokens";
import ObAlert from "./ObAlert.vue";
import { useToast } from "./toast";

const { toasts, dismiss } = useToast();
</script>

<template>
  <div :class="toast.viewport" aria-label="Notificações">
    <div v-for="item in toasts" :key="item.id" :class="toast.item">
      <ObAlert :title="item.title" :variant="item.variant ?? 'info'" dismissible @dismiss="dismiss(item.id)">
        {{ item.description }}
      </ObAlert>
    </div>
  </div>
</template>
