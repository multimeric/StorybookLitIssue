import type { Meta, StoryObj } from '@storybook/web-components-vite';

import  './my-element';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import type { MyElement, MyElementProps } from './my-element';

const { args, argTypes, template } = getStorybookHelpers<MyElement>("my-element");

console.log(argTypes);

const meta = {
  title: 'Example/Button',
  tags: ['autodocs'],
  args,
  argTypes,
  render: args => template(args)
} satisfies Meta<MyElementProps> 

export default meta;
type Story = StoryObj<MyElementProps>;

export const Primary: Story = { };