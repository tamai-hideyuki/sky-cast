import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WeatherPage } from "./WeatherPage";

vi.mock("@/lib/api", () => ({
  fetchWeatherForecast: vi.fn(),
}));

import { fetchWeatherForecast } from "@/lib/api";
const mockFetch = vi.mocked(fetchWeatherForecast);

// テストではリトライを無効化し、
// エラー分岐をすぐに検証できるようにするため
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

const renderWeatherPageWithRoute = (path: string) => {
  const queryClient = createTestQueryClient();

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/:prefectureEn" element={<WeatherPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("WeatherPage", () => {
  describe("有効な地域名が指定された場合", () => {
    const mockData = {
      list: [{ dt: 1770068613, main: { temp: 8.5 }, weather: [{ icon: "01d" }] }],
    };

    it("有効な地域名の場合、日本語名と天気データが表示されること", async () => {
      mockFetch.mockResolvedValue(mockData);

      renderWeatherPageWithRoute("/Tokyo");

      await waitFor(() => {
        expect(
          screen.getByRole("heading", { name: "東京の天気" }),
        ).toBeInTheDocument();
      });

      expect(screen.getByText("8.5°C")).toBeInTheDocument();
      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith("Tokyo", expect.any(String));
    });
  });
  describe("ルートパラメータが不正な場合", () => {
    it("許可リストにない地域名の場合、APIを呼ばずにエラー画面を表示すること", () => {
      renderWeatherPageWithRoute("/InvalidCity");

      expect(screen.getByText("エラー")).toBeInTheDocument();
      expect(
        screen.getByText("天気情報の取得に失敗しました。"),
      ).toBeInTheDocument();
      expect(mockFetch).not.toHaveBeenCalled();
    });

    it("URLエンコードされた空白などの不正なルートパラメータは、APIを呼ばずにエラーを表示すること", () => {
      renderWeatherPageWithRoute("/%20");

      expect(screen.getByText("エラー")).toBeInTheDocument();
      expect(mockFetch).not.toHaveBeenCalled();
    });
  });

  describe("APIリクエストが失敗した場合", () => {
    it("APIが5xxエラーを返した場合、サーバーエラー画面を表示すること", async () => {
      mockFetch.mockRejectedValue({ status: 500, message: "API error: 500" });

      renderWeatherPageWithRoute("/Tokyo");

      await waitFor(() => {
        expect(screen.getByText("サーバーエラー")).toBeInTheDocument();
      });
      expect(
        screen.getByText("サーバーで問題が発生しました。時間をおいて再度お試しください。"),
      ).toBeInTheDocument();

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith("Tokyo", expect.any(String));
    });

    it("APIが4xxエラーを返した場合は、サーバーエラー扱いにせずに、汎用エラー画面を表示すること", async () => {
      mockFetch.mockRejectedValue({ status: 404, message: "API error: 404" });

      renderWeatherPageWithRoute("/Tokyo");

      await waitFor(() => {
        expect(screen.getByText("エラー")).toBeInTheDocument();
      });
      expect(screen.queryByText("サーバーエラー")).not.toBeInTheDocument();

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith("Tokyo", expect.any(String));
    });

    it("errorにstatusが含まれない場合、汎用エラー画面を表示すること", async () => {
      mockFetch.mockRejectedValue(new Error("Network error"));

      renderWeatherPageWithRoute("/Tokyo");

      await waitFor(() => {
        expect(screen.getByText("エラー")).toBeInTheDocument();
      });
      expect(screen.queryByText("サーバーエラー")).not.toBeInTheDocument();

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith("Tokyo", expect.any(String));
    });
  });
});
