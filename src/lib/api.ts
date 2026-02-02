import { z } from "zod";

/**
 * OpenWeatherAPIのレスポンス（今回使用する最小構成のもの）
 * 外部APIのため、Zodで必ず検証する
 * 
 * OpenWeatherMapのアイコンコードは 01d, 10n, 50d のように数字2桁 + d/nの形式のため、
 */
const WeatherForecastItemSchema = z.object({
  dt: z.number(),
  main: z.object({ temp: z.number() }),
  weather: z.array(z.object({ icon: z.string().regex(/^\d{2}[dn]$/) })),
});

// APIレスポンス構造に合わせたラッパー
const WeatherForecastResponseSchema = z.object({
  list: z.array(WeatherForecastItemSchema),
});

/**
 * APIクライアント層が返却する型
 * Zodスキーマと常に同期する
 */
export type WeatherForecastResponse = z.infer<
  typeof WeatherForecastResponseSchema
>;

export const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

/**
 * 天気予報を取得する API クライアント関数
 *
 * この関数の責務は以下に限定します
 * - URL を正しく組み立てること
 * - fetch を実行すること
 * - HTTP レベルの失敗を検知すること
 * - レスポンス JSON の構造を検証すること
 *
 * ※ ビジネスロジックや表示用の意味付けは一切行いません。
 */
export const fetchWeatherForecast = async (
  prefectureName: string,
  apiKey: string,
): Promise<WeatherForecastResponse> => {
  const params = new URLSearchParams({
    q: prefectureName,
    units: "metric",
    lang: "ja",
    APPID: apiKey,
  });

  // サーバーが応答しない場合UIが長時間ハングするため、その対応が必要ですが、
  // 構成のシンプルさを優先し、タイムアウト制御やエラークラスの抽象化は行っていません
  const response = await fetch(`${BASE_URL}?${params.toString()}`);

  if (!response.ok) {
    throw {
      status: response.status,
      message: `API error: ${response.status}`,
    };
  }

  const data: unknown = await response.json();
  return WeatherForecastResponseSchema.parse(data);
};;
