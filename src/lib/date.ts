// toLocaleStringは微妙な誤差が出る可能性がありますが、
// 今回は表示用途のみで、フォーマットに関する明確な仕様やテスト要件がなかったため、
// 実装コストと可読性を優先して toLocaleString を採用しました。

type UnixSeconds = number;

export const formatDateTime = (unixSeconds: UnixSeconds): string => {
  return new Date(unixSeconds * 1000).toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo",
  });
};
