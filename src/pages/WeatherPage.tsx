import { useParams } from "react-router-dom";
import { useWeatherForecast } from "@/hooks/useWeatherForecast";
import { PREFECTURES } from "@/constants/prefecture";
import { WeatherPageView } from "./WeatherPageView";

export const WeatherPage = () => {
  const { prefectureEn } = useParams<{ prefectureEn: string }>();

  const currentPrefecture = PREFECTURES.find(
    (prefecture) => prefecture.nameEn === prefectureEn,
  );
  
  const { data, isLoading, isError, error } = useWeatherForecast(prefectureEn);

  if (isLoading) {
    return <WeatherPageView status="loading" />;
  }

  // api.tsではErroではなく { status, message }をthrowしているため、
  // ここでランタイム型ガードを行い、5xx とそれ以外を区別しています
  if (isError) {
    const is5xx =
      error != null &&
      typeof error === "object" &&
      "status" in error &&
      typeof error.status === "number" &&
      error.status >= 500;

    return <WeatherPageView status="error" is5xx={is5xx} />;
  }

  // 到達しないはずだが、型ガードとして
  if (!data) {
    throw new Error(
      "WeatherPage reached an invalid state: data is missing after successful query",
    );
  }

  const prefectureName = currentPrefecture
    ? currentPrefecture.nameJa
    : (prefectureEn ?? "");

  return (
    <WeatherPageView
      status="success"
      prefectureName={prefectureName}
      data={data}
    />
  );
};
