import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "@spgi/spgi-ui";

const meta: Meta<typeof Checkbox> = {
  title: "Forms/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Basic: Story = {
  render: () => <Checkbox label="I agree" defaultChecked />,
};
