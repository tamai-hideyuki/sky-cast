// リスト表示するものが日本だけだったので、都道府県という意味でこの名称にしています。
export type Prefecture = {
  nameJa: string;
  nameEn: string;
};

export const PREFECTURES: Prefecture[] = [
  { nameJa: "東京", nameEn: "Tokyo" },
  { nameJa: "兵庫", nameEn: "Hyogo" },
  { nameJa: "大分", nameEn: "Oita" },
  { nameJa: "北海道", nameEn: "Hokkaido" },
];
