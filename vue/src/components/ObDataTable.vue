<script setup lang="ts" generic="T extends object">
import { paginate, sortRows, table, toggleSort, type DataColumn, type SortState } from "@orbe/tokens";
import { computed, ref } from "vue";

const props = withDefaults(defineProps<{ columns: DataColumn[]; rows: readonly T[]; caption: string; pageSize?: number }>(), {
  pageSize: 5,
});

const sort = ref<SortState | null>(null);
const page = ref(1);
const sorted = computed(() => sortRows(props.rows, sort.value));
const view = computed(() => paginate(sorted.value, page.value, props.pageSize));

function cell(row: T, key: string) {
  return String((row as Record<string, unknown>)[key] ?? "");
}

function onSort(key: string) {
  sort.value = toggleSort(sort.value, key);
  page.value = 1;
}
</script>

<template>
  <div :class="table.wrap">
    <table :class="table.table">
      <caption :class="table.caption">{{ caption }}</caption>
      <thead :class="table.head">
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            :class="[table.th, column.align === 'right' ? table.thRight : '']"
            :aria-sort="column.sortable ? (sort?.key === column.key ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none') : undefined"
          >
            <button v-if="column.sortable" type="button" :class="[table.sortButton, column.align === 'right' ? table.thRight : '']" @click="onSort(column.key)">
              {{ column.header }}
              <span aria-hidden="true">{{ sort?.key === column.key ? (sort.direction === "asc" ? "↑" : "↓") : "↕" }}</span>
            </button>
            <template v-else>{{ column.header }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="view.rows.length === 0">
          <td :class="table.empty" :colspan="columns.length">Nenhum registro</td>
        </tr>
        <tr v-for="(row, index) in view.rows" v-else :key="index" class="hover:bg-surface-sunken/70">
          <td v-for="column in columns" :key="column.key" :class="[table.td, column.align === 'right' ? table.tdRight : '']">
            {{ cell(row, column.key) }}
          </td>
        </tr>
      </tbody>
    </table>
    <div :class="table.footer">
      <p>{{ view.from }}–{{ view.to }} de {{ view.total }}</p>
      <nav aria-label="Paginação" class="flex gap-2">
        <button type="button" :class="table.pageButton" aria-label="Página anterior" :disabled="view.page <= 1" @click="page -= 1">Anterior</button>
        <button type="button" :class="table.pageButton" aria-label="Próxima página" :disabled="view.page >= view.pageCount" @click="page += 1">Próxima</button>
      </nav>
    </div>
  </div>
</template>
