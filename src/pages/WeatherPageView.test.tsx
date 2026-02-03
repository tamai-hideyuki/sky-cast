import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { WeatherPageView } from "./WeatherPageView";

const renderView = (props: Parameters<typeof WeatherPageView>[0]) =>
  render(
    <MemoryRouter>
      <WeatherPageView {...props} />
    </MemoryRouter>,
  );

const mockData = {
  list: [
    { dt: 1770006600, main: { temp: 8.5 }, weather: [{ icon: "01d" }] },
    { dt: 1770093000, main: { temp: 10.2 }, weather: [{ icon: "02d" }] },
  ],
};

describe("WeatherPageView", () => {
  describe("loading状態", () => {
    it("読み込み中のスケルトンUIが表示されること", () => {
      const { container } = renderView({ status: "loading" });

      const skeletons = container.querySelectorAll('[data-slot="skeleton"]');
      expect(skeletons.length).toBeGreaterThan(0);
    });

    it("天気データもエラーメッセージも表示されないこと", () => {
      renderView({ status: "loading" });

      expect(screen.queryByText(/°C/)).not.toBeInTheDocument();
      expect(screen.queryByText("サーバーエラー")).not.toBeInTheDocument();
      expect(screen.queryByText("エラー")).not.toBeInTheDocument();
    });
  });

  describe("error状態（5xx）", () => {
    it("サーバーエラーのタイトルと案内メッセージが表示されること", () => {
      renderView({ status: "error", variant: "server" });

      expect(screen.getByText("サーバーエラー")).toBeInTheDocument();
      expect(
        screen.getByText(
          "サーバーで問題が発生しました。時間をおいて再度お試しください。",
        ),
      ).toBeInTheDocument();
    });

    it("ホームへの導線が提供されること", () => {
      renderView({ status: "error", variant: "server" });

      const homeLink = screen.getByRole("link", { name: "ホームに戻る" });
      expect(homeLink).toHaveAttribute("href", "/");
    });

    it("天気データは表示されないこと", () => {
      renderView({ status: "error", variant: "server" });

      expect(screen.queryByText(/°C/)).not.toBeInTheDocument();
      expect(screen.queryByAltText("天気アイコン")).not.toBeInTheDocument();
    });
  });

  describe("error状態（5xx以外）", () => {
    it("汎用エラーのタイトルと案内メッセージが表示されること", () => {
      renderView({ status: "error", variant: "generic" });

      expect(screen.getByText("エラー")).toBeInTheDocument();
      expect(
        screen.getByText("天気情報の取得に失敗しました。"),
      ).toBeInTheDocument();
    });

    it("サーバーエラー固有のメッセージは表示されないこと", () => {
      renderView({ status: "error", variant: "generic" });

      expect(screen.queryByText("サーバーエラー")).not.toBeInTheDocument();
    });
  });

  describe("success状態", () => {
    it("選択した地域名が見出しに表示されること", () => {
      renderView({ status: "success", prefectureName: "東京", data: mockData });

      expect(
        screen.getByRole("heading", { name: "東京の天気" }),
      ).toBeInTheDocument();
    });

    it("天気データの件数分だけ気温が表示されること", () => {
      renderView({ status: "success", prefectureName: "東京", data: mockData });

      expect(screen.getByText("8.5°C")).toBeInTheDocument();
      expect(screen.getByText("10.2°C")).toBeInTheDocument();
    });

    it("各天気データに対応するアイコン画像が正しいURLで表示されること", () => {
      renderView({ status: "success", prefectureName: "東京", data: mockData });

      const icons = screen.getAllByAltText("天気アイコン");

      expect(icons).toHaveLength(2);
      expect(icons[0]).toHaveAttribute(
        "src",
        "https://openweathermap.org/img/wn/01d@2x.png",
      );
      expect(icons[1]).toHaveAttribute(
        "src",
        "https://openweathermap.org/img/wn/02d@2x.png",
      );
    });

    it("各天気データに対応する日時が「YYYY/M/D HH:mm:ss」形式（日本時間）で表示されること", () => {
      renderView({ status: "success", prefectureName: "東京", data: mockData });

      const renderedDates = screen
        .getAllByText(/\d{4}\/\d{1,2}\/\d{1,2} \d{2}:\d{2}:\d{2}/)
        .map((el) => el.textContent);

      expect(renderedDates).toStrictEqual([
        "2026/2/2 13:30:00",
        "2026/2/3 13:30:00",
      ]);
    });

    it("ホームへの戻るリンクが提供されること", () => {
      renderView({ status: "success", prefectureName: "東京", data: mockData });

      const backLink = screen.getByRole("link", { name: "← 戻る" });
      expect(backLink).toHaveAttribute("href", "/");
    });

    it("エラーメッセージは表示されないこと", () => {
      renderView({ status: "success", prefectureName: "東京", data: mockData });

      expect(screen.queryByText("サーバーエラー")).not.toBeInTheDocument();
      expect(screen.queryByText("エラー")).not.toBeInTheDocument();
    });
  });
});
