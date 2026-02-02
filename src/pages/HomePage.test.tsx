import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HomePage } from "./HomePage";

// 共通関数：　HomePageをRouterが存在する前提のテスト用React環境で描画するためのもの
const renderHomePage = () =>
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );

describe("HomePage", () => {
    it.each([
        ["東京", "/Tokyo"],
        ["兵庫", "/Hyogo"],
        ["大分", "/Oita"],
        ["北海道", "/Hokkaido"],
    ])("地域 「%s」はパス「%s」にリンクしている", (label, href) => {
        renderHomePage();
        const link = screen.getByRole("link", { name: label });
        expect(link).toHaveAttribute("href", href);
    });

  it("仕様で定められた4つの地域名がすべて表示されること", () => {
    renderHomePage();
    const expectedRegions = ["東京", "兵庫", "大分", "北海道"];
    for (const region of expectedRegions) {
      expect(screen.getByText(region)).toBeInTheDocument();
    }
  });

  it("表示される地域リンクは仕様通り4件のみであること", () => {
    renderHomePage();
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(4);
  });
});
