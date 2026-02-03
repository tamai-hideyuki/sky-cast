import { describe, it, expect } from "vitest";
import { formatDateTime } from "./date";

describe("formatDateTime", () => {
  it("Unix timestampをJST指定で表示用文字列にフォーマットすること", () => {
    const unixTimestamp = 1767193200;
    const result = formatDateTime(unixTimestamp);
    expect(result).toBe("2026/1/1 0:00:00");
  });
});
