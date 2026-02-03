import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { formatDateTime } from "@/lib/date";
import type { WeatherForecastResponse } from "@/lib/api";

type WeatherPageViewProps =
  | { status: "loading" }
  | { status: "error"; variant: "server" | "generic" }
  | {
      status: "success";
      prefectureName: string;
      data: WeatherForecastResponse;
    };

// ガード節で状態ごとに早期returnし、正常系を最後に残す
export const WeatherPageView = (props: WeatherPageViewProps) => {
  if (props.status === "loading") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="flex flex-col gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      </div>
    );
  }

  // 判定ロジック自体はContainer側に任せて、Viewは結果だけを受け取るようにする
  if (props.status === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <Alert variant="destructive" className="justify-items-center">
          <AlertTitle className="text-center">
            {props.variant === "server" ? "サーバーエラー" : "エラー"}
          </AlertTitle>
          <AlertDescription className="justify-items-center text-center">
            {props.variant === "server"
              ? "サーバーで問題が発生しました。時間をおいて再度お試しください。"
              : "天気情報の取得に失敗しました。"}
          </AlertDescription>
        </Alert>
        <Link to="/">
          <Button className="mt-4">ホームに戻る</Button>
        </Link>
      </div>
    );
  }

  // リスト更新時の差分検出を正確にするため、配列のindexではなく、意味のある一意な値をReactのkeyに使う
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Link to="/">
          <Button variant="outline" size="sm">
            ← 戻る
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">{props.prefectureName}の天気</h1>
      </div>
      <div className="flex flex-col gap-2 w-full max-w-md">
        {props.data.list.map((item) => (
          <Card key={item.dt}>
            <CardContent className="flex items-center justify-center gap-4 p-4">
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                alt="天気アイコン"
                className="w-12 h-12"
              />
              <div>
                <p className="text-lg font-semibold">{item.main.temp}°C</p>
                <p className="text-sm text-muted-foreground">
                  {formatDateTime(item.dt)}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
