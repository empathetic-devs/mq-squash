import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button } from './Button';

// Set on the Chromatic step in .github/workflows/chromatic.yml. Storybook inlines
// STORYBOOK_* vars into the bundle at build time, so each CI run bakes in its own event.
const eventName = import.meta.env.STORYBOOK_GITHUB_EVENT_NAME;

const meta = {
  title: 'Example/MergeQueueTripwire',
  component: Button,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Renders normally everywhere except merge queue builds, where it throws. */
export const FailsInMergeQueue: Story = {
  args: {
    label: 'Merge queue tripwire',
  },
  render: (args) => {
    if (eventName === 'merge_group') {
      throw new Error('Intentional failure: this story only breaks in merge queue builds');
    }
    return <Button {...args} />;
  },
};
