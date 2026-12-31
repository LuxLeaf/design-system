import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

import { Button } from './Button';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Example/Button',
  component: Button,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    backgroundColor: { control: 'color' },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  args: { onClick: fn(), backgroundColor: '#ffd700' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    primary: true,
    label: 'Button',
  },
};

export const Secondary: Story = {
  args: {
    label: 'Button',
  },
};

export const OAuthButton: Story = {
  args: {
    label: 'OAuth Button',
  },
};

export const SecondaryOAuthButton: Story = {
  name: 'Secondary OAuth Button',
  args: {
    label: 'OAuth Button',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    label: 'Button',
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    label: 'Small Button',
  },
};

export const Flaky: Story = {
  args: { label: 'Flaky Button' },
  render: (args) => {
    // Sub-pixel translate makes anti-aliasing differ between captures,
    // which triggers the capture engine's retry path. Text, colors, and
    // layout stay identical, so accessibility rules see a stable DOM.
    const offset = Math.random();
    return Button({
      ...args,
      style: { transform: `translate(${offset}px, ${offset}px)` },
    });
  },
};

export const OneViewport: Story = {
    args: { label: 'One Viewport' },
    parameters: {
      chromatic: {
        modes: { '320px': { viewport: 320 } },
      },
    },
  };

  export const E2EStyleViewport: Story = {
    args: { label: 'E2E Style Viewport' },
    parameters: {
      chromatic: {
        modes: { w1280h800: { viewport: { width: 1280, height: 800 } } },
      },
    },
  };

export const SeveralViewports: Story = {
    args: { label: 'Several Viewports' },
    parameters: {
      chromatic: {
        modes: {
          '320px': { viewport: 320 },
          '1280px': { viewport: 1280 },
        },
      },
    },
  };

  export const NamedMode: Story = {
    args: { label: 'Named Mode' },
    parameters: {
      chromatic: {
        modes: { Mobile: { viewport: 320 } },
      },
    },
  };