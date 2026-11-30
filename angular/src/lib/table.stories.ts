import type { Meta, StoryObj } from '@storybook/angular';
import { projectColumns, projectRows } from '@orbe/tokens';
import { DataTable } from './data-table';
const meta: Meta<DataTable> = {
  title: 'Components/Table',
  component: DataTable,
  tags: ['autodocs'],
  args: { columns: projectColumns, rows: projectRows, caption: 'Projetos do estúdio', pageSize: 4 },
};
export default meta;
type Story = StoryObj<DataTable>;
export const Playground: Story = {};
