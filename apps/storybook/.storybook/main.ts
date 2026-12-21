import { defineMain } from '@storybook/react-vite/node';
import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite'

export default defineMain({
	"stories": [
		"../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
	],
	"addons": [],
	"framework": "@storybook/react-vite",
	viteFinal(config) {
		return mergeConfig(config, {
			resolve: {
				alias: {
					"@simple-parallax/react": fileURLToPath(
						new URL(
							"../../../packages/react/src/index.ts",
							import.meta.url,
						),
					),
				},
				dedupe: ['react', 'react-dom']
			},
		})
	}
});