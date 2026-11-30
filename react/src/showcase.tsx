import { accountTabs, actionItems, planChoices, projectColumns, projectRows, themeChoices } from "@orbe/tokens";
import { useState } from "react";
import { Button } from "./button";
import { DataTable } from "./data-table";
import { Alert, ToastProvider, useToast } from "./feedback";
import { Avatar, Badge, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Skeleton, Spinner } from "./display";
import { Checkbox, Input, RadioGroup, Select, Switch, Textarea } from "./fields";
import { DropdownMenu, Modal, Tabs, Tooltip } from "./overlays";

function ToastTrigger() {
  const { push } = useToast();
  return (
    <Button
      label="Enviar convite"
      variant="secondary"
      icon="arrow-right"
      iconPosition="end"
      onClick={() => push({ title: "Convite enviado", description: "A pessoa recebe um e-mail em instantes.", variant: "success" })}
    />
  );
}

export function Showcase() {
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState("leste");
  const [theme, setTheme] = useState("light");
  const [notes, setNotes] = useState(false);

  return (
    <ToastProvider>
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-[0.22em] text-accent uppercase">Orbe</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-4xl font-semibold tracking-tight">Biblioteca de interface</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                Os mesmos tokens de cor, tipo, raio e espaço. Um formulário, uma tabela e os estados de feedback.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Avatar alt="Orbe" initials="OR" size="lg" />
              <Badge label="Estável" variant="success" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button label="Publicar" icon="check" />
            <Button label="Rascunho" variant="outline" />
            <Button label="Arquivar" variant="ghost" />
            <Button label="Excluir" variant="danger" icon="trash" />
            <Button label="Salvando" loading />
            <Tooltip content="Atalho: ⌘S">
              <Button label="Atalho" variant="secondary" size="sm" />
            </Tooltip>
            <DropdownMenu label="Ações" items={actionItems} />
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Novo projeto</CardTitle>
              <CardDescription>Campos com rótulo, dica e erro.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <Input label="Nome" placeholder="Atlas" hint="Aparece no menu e nos convites." required />
                <Input label="E-mail" type="email" defaultValue="equipe@" error="Inclua um domínio válido." required />
                <Textarea label="Resumo" placeholder="O que este projeto guarda?" rows={3} />
                <Select label="Plano" options={planChoices} value={plan} onChange={setPlan} />
                <RadioGroup label="Tema do arquivo" options={themeChoices} value={theme} onChange={setTheme} name="tema" />
                <Checkbox label="Receber notas de versão" description="Um e-mail por mês." checked={notes} onChange={setNotes} />
                <Switch label="Comentários abertos" description="Qualquer pessoa da equipe pode responder." defaultChecked />
              </div>
            </CardContent>
            <CardFooter>
              <Button label="Criar projeto" onClick={() => setOpen(true)} />
              <Button label="Cancelar" variant="ghost" />
            </CardFooter>
          </Card>

          <div className="flex flex-col gap-4">
            <Alert title="Revisão pendente" variant="warning">
              Dois arquivos ainda não têm descrição.
            </Alert>
            <Alert title="Publicado" variant="success" dismissible>
              O ambiente Leste já está no ar.
            </Alert>
            <Card>
              <CardHeader>
                <CardTitle>Estados</CardTitle>
                <CardDescription>Carregamento, selos e abas.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <Spinner label="Sincronizando" />
                  <Badge label="Pesquisa" variant="primary" />
                  <Badge label="Pausado" variant="neutral" />
                  <Badge label="Atenção" variant="danger" />
                  <Skeleton variant="circular" width={40} height={40} />
                  <div className="w-32">
                    <Skeleton />
                  </div>
                </div>
                <Tabs items={accountTabs} />
              </CardContent>
              <CardFooter>
                <ToastTrigger />
              </CardFooter>
            </Card>
          </div>
        </div>

        <DataTable columns={projectColumns} rows={projectRows} caption="Projetos do estúdio" pageSize={4} />

        <Modal
          open={open}
          onOpenChange={setOpen}
          title="Criar projeto"
          description="O projeto entra na tabela assim que você confirmar."
          footer={
            <>
              <Button label="Voltar" variant="ghost" onClick={() => setOpen(false)} />
              <Button label="Confirmar" onClick={() => setOpen(false)} />
            </>
          }
        >
          Nada é publicado até a revisão. Você pode arquivar o projeto depois pelo menu de ações.
        </Modal>
      </div>
    </ToastProvider>
  );
}
