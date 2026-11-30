import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { accountTabs, actionItems, planChoices, projectColumns, projectRows, themeChoices } from '@orbe/tokens';
import { Button } from './button';
import { DataTable } from './data-table';
import { Avatar, Badge, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Skeleton, Spinner } from './display';
import { Alert, ToastService, Toaster } from './feedback';
import { CheckboxField, RadioGroupField, SelectField, SwitchField, TextField, TextareaField } from './fields';
import { DropdownMenu, Modal, Tabs, Tooltip } from './overlays';

@Component({
  selector: 'ob-showcase',
  imports: [
    Button,
    DataTable,
    Avatar,
    Badge,
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    Skeleton,
    Spinner,
    Alert,
    Toaster,
    CheckboxField,
    RadioGroupField,
    SelectField,
    SwitchField,
    TextField,
    TextareaField,
    DropdownMenu,
    Modal,
    Tabs,
    Tooltip,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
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
            <ob-avatar alt="Orbe" initials="OR" size="lg" />
            <ob-badge label="Estável" variant="success" />
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <ob-button label="Publicar" icon="check" />
          <ob-button label="Rascunho" variant="outline" />
          <ob-button label="Arquivar" variant="ghost" />
          <ob-button label="Excluir" variant="danger" icon="trash" />
          <ob-button label="Salvando" [loading]="true" />
          <ob-tooltip content="Atalho: ⌘S">
            <ob-button label="Atalho" variant="secondary" size="sm" />
          </ob-tooltip>
          <ob-dropdown-menu label="Ações" [items]="actions" />
        </div>
      </header>

      <div class="grid gap-6 lg:grid-cols-2">
        <ob-card>
          <ob-card-header>
            <ob-card-title>Novo projeto</ob-card-title>
            <ob-card-description>Campos com rótulo, dica e erro.</ob-card-description>
          </ob-card-header>
          <ob-card-content>
            <div class="flex flex-col gap-4">
              <ob-input label="Nome" placeholder="Atlas" hint="Aparece no menu e nos convites." [required]="true" [value]="name()" (valueChange)="name.set($event)" />
              <ob-input label="E-mail" type="email" error="Inclua um domínio válido." [required]="true" [value]="email()" (valueChange)="email.set($event)" />
              <ob-textarea label="Resumo" placeholder="O que este projeto guarda?" [rows]="3" [value]="summary()" (valueChange)="summary.set($event)" />
              <ob-select label="Plano" [options]="plans" [value]="plan()" (valueChange)="plan.set($event)" />
              <ob-radio-group label="Tema do arquivo" name="tema" [options]="themes" [value]="theme()" (valueChange)="theme.set($event)" />
              <ob-checkbox label="Receber notas de versão" description="Um e-mail por mês." [checked]="notes()" (checkedChange)="notes.set($event)" />
              <ob-switch label="Comentários abertos" description="Qualquer pessoa da equipe pode responder." [checked]="comments()" (checkedChange)="comments.set($event)" />
            </div>
          </ob-card-content>
          <ob-card-footer>
            <ob-button label="Criar projeto" (clicked)="open.set(true)" />
            <ob-button label="Cancelar" variant="ghost" />
          </ob-card-footer>
        </ob-card>

        <div class="flex flex-col gap-4">
          <ob-alert title="Revisão pendente" variant="warning">Dois arquivos ainda não têm descrição.</ob-alert>
          <ob-alert title="Publicado" variant="success" [dismissible]="true">O ambiente Leste já está no ar.</ob-alert>
          <ob-card>
            <ob-card-header>
              <ob-card-title>Estados</ob-card-title>
              <ob-card-description>Carregamento, selos e abas.</ob-card-description>
            </ob-card-header>
            <ob-card-content>
              <div class="mb-4 flex flex-wrap items-center gap-3">
                <ob-spinner label="Sincronizando" />
                <ob-badge label="Pesquisa" variant="primary" />
                <ob-badge label="Pausado" variant="neutral" />
                <ob-badge label="Atenção" variant="danger" />
                <ob-skeleton variant="circular" [width]="40" [height]="40" />
                <div class="w-32"><ob-skeleton /></div>
              </div>
              <ob-tabs [items]="tabs" />
            </ob-card-content>
            <ob-card-footer>
              <ob-button label="Enviar convite" variant="secondary" icon="arrow-right" iconPosition="end" (clicked)="invite()" />
            </ob-card-footer>
          </ob-card>
        </div>
      </div>

      <ob-data-table [columns]="columns" [rows]="rows" caption="Projetos do estúdio" [pageSize]="4" />

      <ob-modal [open]="open()" (openChange)="open.set($event)" title="Criar projeto" description="O projeto entra na tabela assim que você confirmar.">
        Nada é publicado até a revisão. Você pode arquivar o projeto depois pelo menu de ações.
        <div obModalFooter>
          <ob-button label="Voltar" variant="ghost" (clicked)="open.set(false)" />
          <ob-button label="Confirmar" (clicked)="open.set(false)" />
        </div>
      </ob-modal>
      <ob-toaster />
    </div>
  `,
})
export class Showcase {
  private readonly toasts = inject(ToastService);
  protected readonly actions = actionItems;
  protected readonly plans = planChoices;
  protected readonly themes = themeChoices;
  protected readonly tabs = accountTabs;
  protected readonly columns = projectColumns;
  protected readonly rows = projectRows;
  protected readonly open = signal(false);
  protected readonly name = signal('');
  protected readonly email = signal('equipe@');
  protected readonly summary = signal('');
  protected readonly plan = signal('leste');
  protected readonly theme = signal('light');
  protected readonly notes = signal(false);
  protected readonly comments = signal(true);

  protected invite() {
    this.toasts.push({
      title: 'Convite enviado',
      description: 'A pessoa recebe um e-mail em instantes.',
      variant: 'success',
    });
  }
}
