// UI層のために、天気予報データ取得を“状態付きで”提供することが関心ごと
import { useQuery } from "@tanstack/react-query";
import { fetchWeatherForecast } from "@/lib/api";

export const useWeatherForecast = (prefectureEn: string | undefined) => {
  return useQuery({
    queryKey: ["weather", prefectureEn],
    queryFn: () => {
      const apiKey = import.meta.env.VITE_OPENWEATHERMAP_API_KEY;
      if (!apiKey) {
        throw new Error("VITE_OPENWEATHERMAP_API_KEY is not defined");
      }
      return fetchWeatherForecast(prefectureEn ?? "", apiKey);
    },
    enabled: typeof prefectureEn === "string",
    retry: false,
  });
};
