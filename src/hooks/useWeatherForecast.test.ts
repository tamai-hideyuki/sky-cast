import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createElement, type ReactNode } from "react";
import { useWeatherForecast } from "./useWeatherForecast";

vi.mock("@/lib/api", () => ({
  fetchWeatherForecast: vi.fn(),
}));

import { fetchWeatherForecast } from "@/lib/api";
const mockFetch = vi.mocked(fetchWeatherForecast);

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("useWeatherForecast", () => {
  it("都道府県名を渡すとAPIが呼ばれ、取得データがそのまま返されること", async () => {
    const mockData = {
      list: [
        { dt: 1706616000, main: { temp: 8.5 }, weather: [{ icon: "01d" }] },
      ],
    };
    mockFetch.mockResolvedValue(mockData);

    const { result } = renderHook(() => useWeatherForecast("Tokyo"), {
      wrapper: createWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith("Tokyo", expect.any(String));
    expect(result.current.data).toStrictEqual(mockData);
  });

  it("undefinedを渡すとクエリが実行されないこと", () => {
    renderHook(() => useWeatherForecast(undefined), {
      wrapper: createWrapper(),
    });

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("APIがエラーを返すとデータが取得できないこと", async () => {
    mockFetch.mockRejectedValue({ status: 500, message: "API error: 500" });

    const { result } = renderHook(() => useWeatherForecast("Tokyo"), {
      wrapper: createWrapper(),
    });
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.data).toBeUndefined();
  });

  it("APIが失敗しても再実行されないこと", async () => {
    mockFetch.mockRejectedValue(new Error("API error"));

    const { result } = renderHook(() => useWeatherForecast("Tokyo"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(mockFetch).toHaveBeenCalledTimes(1);
  });
});
