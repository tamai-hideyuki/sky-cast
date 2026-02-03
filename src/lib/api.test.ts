import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchWeatherForecast, BASE_URL } from "./api";

const mockResponse = {
  list: [
    {
      dt: 1706616000,
      main: { temp: 8.5 },
      weather: [{ icon: "01d" }],
    },
  ],
};

beforeEach(() => {
  vi.restoreAllMocks();
});

describe("fetchWeatherForecast", () => {
  it("正しいURLでfetchされること", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify(mockResponse), { status: 200 }),
      );

    await fetchWeatherForecast("Tokyo", "test-api-key");

    expect(fetchMock).toHaveBeenCalledWith(
      `${BASE_URL}?q=Tokyo&units=metric&lang=ja&APPID=test-api-key`,
    );
  });

  it("成功時にレスポンスを返すこと", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(mockResponse), { status: 200 }),
    );

    const result = await fetchWeatherForecast("Tokyo", "test-api-key");

    expect(result).toStrictEqual(mockResponse);
  });

  it("HTTPエラー時にrejectされること", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, { status: 500 }),
    );

    await expect(
      fetchWeatherForecast("Tokyo", "test-api-key"),
    ).rejects.toStrictEqual({
      status: 500,
      message: "API error: 500",
    });
  });

  it("JSON構造が不正な場合rejectされること", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ invalid: true }), { status: 200 }),
    );

    await expect(
      fetchWeatherForecast("Tokyo", "test-api-key"),
    ).rejects.toThrow();
  });
});
