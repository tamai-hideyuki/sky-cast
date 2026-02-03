import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router-dom";
import { WeatherPageView } from "./WeatherPageView";
import { weatherMockData } from "./weatherMockData";

const meta: Meta<typeof WeatherPageView> = {
  title: "Pages/WeatherPage",
  component: WeatherPageView,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof WeatherPageView>;

export const Success: Story = {
  args: {
    status: "success",
    prefectureName: "東京",
    data: weatherMockData,
  },
};

export const Loading: Story = {
  args: {
    status: "loading",
  },
};

export const ServerError: Story = {
  args: {
    status: "error",
    variant: "server",
  },
};

export const UnknownError: Story = {
  args: {
    status: "error",
    variant: "generic",
  },
};
