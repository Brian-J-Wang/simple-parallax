import type { Meta, StoryObj } from '@storybook/react-vite';
import { ParallaxFrame } from '@simple-parallax/react';

const meta = {
	title: 'Parallax/ParallaxFrame',
	component: ParallaxFrame,
} satisfies Meta<typeof ParallaxFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		children: 'Parallax Frame',
	},
};
