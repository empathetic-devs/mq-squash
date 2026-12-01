import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button } from './Button';

const meta = {
  title: 'Example/MergeQueueTripwire',
  component: Button,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Baseline for merge queue tests: renders the same button in every build. */
export const FailsInMergeQueue: Story = {
  args: {
    label: 'Merge queue tripwire',
  },
  render: (args) => <Button {...args} />,
};
