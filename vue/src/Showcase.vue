<script setup lang="ts">
import { accountTabs, actionItems, planChoices, projectColumns, projectRows, themeChoices } from "@orbe/tokens";
import { ref } from "vue";
import ObAlert from "./components/ObAlert.vue";
import ObAvatar from "./components/ObAvatar.vue";
import ObBadge from "./components/ObBadge.vue";
import ObButton from "./components/ObButton.vue";
import ObCard from "./components/ObCard.vue";
import ObCheckbox from "./components/ObCheckbox.vue";
import ObDataTable from "./components/ObDataTable.vue";
import ObDropdownMenu from "./components/ObDropdownMenu.vue";
import ObInput from "./components/ObInput.vue";
import ObModal from "./components/ObModal.vue";
import ObRadioGroup from "./components/ObRadioGroup.vue";
import ObSelect from "./components/ObSelect.vue";
import ObSkeleton from "./components/ObSkeleton.vue";
import ObSpinner from "./components/ObSpinner.vue";
import ObSwitch from "./components/ObSwitch.vue";
import ObTabs from "./components/ObTabs.vue";
import ObTextarea from "./components/ObTextarea.vue";
import ObToaster from "./components/ObToaster.vue";
import ObTooltip from "./components/ObTooltip.vue";
import { useToast } from "./components/toast";

const open = ref(false);
const plan = ref("leste");
const theme = ref("light");
const notes = ref(false);
const name = ref("");
const email = ref("equipe@");
const summary = ref("");
const comments = ref(true);
const { push } = useToast();
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-8">
    <header class="flex flex-col gap-4">
      <p class="text-xs font-semibold tracking-[0.22em] text-accent uppercase">Orbe</p>
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="font-serif text-4xl font-semibold tracking-tight">Biblioteca de interface</h1>
          <p class="mt-2 max-w-xl text-sm leading-6 text-muted">
            Os mesmos tokens de cor, tipo, raio e espaço. Um formulário, uma tabela e os estados de feedback.
          </p>
        </div>
        <div class="flex items-center gap-3">
          <ObAvatar alt="Orbe" initials="OR" size="lg" />
          <ObBadge label="Estável" variant="success" />
        </div>
      </div>
      <div class="flex flex-wrap gap-2">
        <ObButton label="Publicar" icon="check" />
        <ObButton label="Rascunho" variant="outline" />
        <ObButton label="Arquivar" variant="ghost" />
        <ObButton label="Excluir" variant="danger" icon="trash" />
        <ObButton label="Salvando" loading />
        <ObTooltip content="Atalho: ⌘S">
          <ObButton label="Atalho" variant="secondary" size="sm" />
        </ObTooltip>
        <ObDropdownMenu label="Ações" :items="actionItems" />
      </div>
    </header>

    <div class="grid gap-6 lg:grid-cols-2">
      <ObCard>
        <template #title>Novo projeto</template>
        <template #description>Campos com rótulo, dica e erro.</template>
        <div class="flex flex-col gap-4">
          <ObInput v-model="name" label="Nome" placeholder="Atlas" hint="Aparece no menu e nos convites." required />
          <ObInput v-model="email" label="E-mail" type="email" error="Inclua um domínio válido." required />
          <ObTextarea v-model="summary" label="Resumo" placeholder="O que este projeto guarda?" :rows="3" />
          <ObSelect v-model="plan" label="Plano" :options="planChoices" />
          <ObRadioGroup v-model="theme" label="Tema do arquivo" :options="themeChoices" name="tema" />
          <ObCheckbox v-model="notes" label="Receber notas de versão" description="Um e-mail por mês." />
          <ObSwitch v-model="comments" label="Comentários abertos" description="Qualquer pessoa da equipe pode responder." />
        </div>
        <template #footer>
          <ObButton label="Criar projeto" @click="open = true" />
          <ObButton label="Cancelar" variant="ghost" />
        </template>
      </ObCard>

      <div class="flex flex-col gap-4">
        <ObAlert title="Revisão pendente" variant="warning">Dois arquivos ainda não têm descrição.</ObAlert>
        <ObAlert title="Publicado" variant="success" dismissible>O ambiente Leste já está no ar.</ObAlert>
        <ObCard>
          <template #title>Estados</template>
          <template #description>Carregamento, selos e abas.</template>
          <div class="mb-4 flex flex-wrap items-center gap-3">
            <ObSpinner label="Sincronizando" />
            <ObBadge label="Pesquisa" variant="primary" />
            <ObBadge label="Pausado" variant="neutral" />
            <ObBadge label="Atenção" variant="danger" />
            <ObSkeleton variant="circular" :width="40" :height="40" />
            <div class="w-32"><ObSkeleton /></div>
          </div>
          <ObTabs :items="accountTabs" />
          <template #footer>
            <ObButton
              label="Enviar convite"
              variant="secondary"
              icon="arrow-right"
              icon-position="end"
              @click="push({ title: 'Convite enviado', description: 'A pessoa recebe um e-mail em instantes.', variant: 'success' })"
            />
          </template>
        </ObCard>
      </div>
    </div>

    <ObDataTable :columns="projectColumns" :rows="projectRows" caption="Projetos do estúdio" :page-size="4" />
    <ObModal v-model:open="open" title="Criar projeto" description="O projeto entra na tabela assim que você confirmar.">
      Nada é publicado até a revisão. Você pode arquivar o projeto depois pelo menu de ações.
      <template #footer>
        <ObButton label="Voltar" variant="ghost" @click="open = false" />
        <ObButton label="Confirmar" @click="open = false" />
      </template>
    </ObModal>
    <ObToaster />
  </div>
</template>
