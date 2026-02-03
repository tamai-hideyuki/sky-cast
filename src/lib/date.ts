// toLocaleStringは環境差によって、微妙な誤差が出る可能性がありますが、
// 本アプリでは「表示用途のみ」であり、
// フォーマットの厳密な仕様・テスト要件が存在しないため採用しています
// 厳密な日付制御が必要になった場合は date-fns 等の導入を検討
type UnixSeconds = number;

export const formatDateTime = (unixSeconds: UnixSeconds): string => {
  return new Date(unixSeconds * 1000).toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo",
  });
};
