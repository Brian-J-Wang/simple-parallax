import type { Meta, StoryObj } from '@storybook/react-vite';
import { ParallaxLayer } from '@simple-parallax/react';

const meta = {
	title: 'Parallax/ParallaxLayer',
	component: ParallaxLayer,
} satisfies Meta<typeof ParallaxLayer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		zIndex: 0,
		children: 'Parallax Layer',
	},
};
