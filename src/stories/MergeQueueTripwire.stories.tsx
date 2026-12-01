import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button } from './Button';

// Set on the Chromatic step in .github/workflows/chromatic.yml. Storybook inlines
// STORYBOOK_* vars into the bundle at build time, so each CI run bakes in its own values.
const eventName = import.meta.env.STORYBOOK_GITHUB_EVENT_NAME;
const runId = import.meta.env.STORYBOOK_GITHUB_RUN_ID;

const meta = {
  title: 'Example/MergeQueueTripwire',
  component: Button,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Renders normally on PR builds; renders a guaranteed visual change in merge queue builds. */
export const FailsInMergeQueue: Story = {
  args: {
    label: 'Merge queue tripwire',
  },
  render: (args) => {
    if (eventName === 'merge_group') {
      // Unique per run, so it never matches a baseline, even if someone accepts a previous change.
      return <Button {...args} primary backgroundColor="#e11d48" label={`Merge queue run ${runId}`} />;
    }
    return <Button {...args} />;
  },
};
