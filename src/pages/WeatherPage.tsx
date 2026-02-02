import { useParams } from "react-router-dom";
import { useWeatherForecast } from "@/hooks/useWeatherForecast";
import { PREFECTURES } from "@/constants/prefecture";
import { WeatherPageView } from "./WeatherPageView";

export const WeatherPage = () => {
  const { prefectureEn } = useParams<{ prefectureEn: string }>();

  // 毎回 O(n) 探索が走るのが気になる
  // 配列長が増えるとコストが増加し、かつ再レンダリング時にも毎回実行してしまう
  const currentPrefecture = PREFECTURES.find(
    (prefecture) => prefecture.nameEn === prefectureEn,
  );

  // 許可リストにない地域名の場合、APIを呼ばずにエラー表示
  // 不正なパラメータによるAPIリクエストの消費を防ぐため
  const validPrefectureEn = currentPrefecture?.nameEn;

  const { data, isLoading, isError, error } =
    useWeatherForecast(validPrefectureEn);

  if (!currentPrefecture) {
    return <WeatherPageView status="error" is5xx={false} />;
  }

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

  const prefectureName = currentPrefecture.nameJa;

  return (
    <WeatherPageView
      status="success"
      prefectureName={prefectureName}
      data={data}
    />
  );
};
