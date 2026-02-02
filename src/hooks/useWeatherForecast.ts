// UI層のために、天気予報データ取得を“状態付きで”提供することが関心ごと
import { useQuery } from "@tanstack/react-query";
import { fetchWeatherForecast } from "@/lib/api";

// 分けるかどうか悩む
const getApiKey = (): string => {
    const key = import.meta.env.VITE_OPENWEATHERMAP_API_KEY;
    if(!key) {
        throw new Error("VITE_OPENWEATHERMAP_API_KEY is not defined");
    }
    return key;
};

const API_KEY = getApiKey();

export const useWeatherForecast = (prefectureEn: string | undefined) => {
  return useQuery({
    queryKey: ["weather", prefectureEn],
    queryFn: () => fetchWeatherForecast(prefectureEn ?? "", API_KEY),
    enabled: typeof prefectureEn === "string",
  });
};
