import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router-dom";
import { WeatherPageView } from "./WeatherPageView";

const mockWeatherData = {
  list: [
    { dt: 1769914800, main: { temp: 8.5 }, weather: [{ icon: "01d" }] },
    { dt: 1770001200, main: { temp: 10.2 }, weather: [{ icon: "02d" }] },
    { dt: 1770087600, main: { temp: 7.8 }, weather: [{ icon: "03d" }] },
    { dt: 1770174000, main: { temp: 5.1 }, weather: [{ icon: "10n" }] },
    { dt: 1770260400, main: { temp: 3.9 }, weather: [{ icon: "13n" }] },
  ],
};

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
    data: mockWeatherData,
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
