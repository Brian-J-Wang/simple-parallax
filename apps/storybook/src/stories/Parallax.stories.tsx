import { ParallaxFrame, ParallaxLayer, type ParallaxFrameProps } from "@simple-parallax/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

type StoryArgs = ParallaxFrameProps & NonNullable<ParallaxFrameProps["config"]>;

const meta: Meta<StoryArgs> = {
    title: 'Parallax/Parallax',
    component: ParallaxFrame,
    parameters: {
        layout: 'fullscreen',
    },
    argTypes: {
        children: { table: { disable: true } },
        config: { table: { disable: true } },
        intensity: {
            control: { type: 'range', min: 0, max: 5, step: 0.1 },
            description: 'Parallax movement intensity',
            table: { category: 'Config' },
        },
        mouseTracking: {
            control: 'inline-radio',
            options: ['frame', 'document'],
            description: 'Whether mouse position is tracked relative to the frame or whole document',
            table: { category: 'Config' },
        },
        viewportPerspective: {
            control: 'inline-radio',
            options: ['perspective', 'orthographic'],
            table: { category: 'Config' },
        },
        focalPoint: {
            control: { type: 'range', min: -100, max: 100, step: 10 },
            description: 'Focal point of the parallax effect relative to the frame',
            table: { category: 'Config' },
        }
    },
    args: {
        children: null,
        intensity: 1,
        mouseTracking: 'document',
        viewportPerspective: 'perspective',
    },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: ({ intensity, mouseTracking, viewportPerspective, focalPoint }) => (
        <ParallaxFrame
            config={{ intensity, mouseTracking, viewportPerspective, focalPoint }}
            style={{ width: '100vw', height: '100vh' }}
        >
            <ParallaxLayer zIndex={-5} style={{ backgroundColor: "red", width: "125px", height: "125px" }}>
                ZerothLayer
            </ParallaxLayer>
            <ParallaxLayer zIndex={-10} style={{ backgroundColor: "orange", width: "150px", height: "150px" }}>
                FirstLayer
            </ParallaxLayer>
            <ParallaxLayer zIndex={-20} style={{ backgroundColor: "yellow", width: "200px", height: "200px" }}>
                Second Layer
            </ParallaxLayer>
            <ParallaxLayer zIndex={-30} style={{ backgroundColor: "green", width: "250px", height: "250px" }}>
                Third Layer
            </ParallaxLayer>
        </ParallaxFrame>
    )
};
