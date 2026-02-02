import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { formatDateTime } from "@/lib/date";
import type { WeatherForecastResponse } from "@/lib/api";

// statusフィールドを判別子として使うUnion型
// これにより
// loading状態のときにdataやis5xxにアクセスしようとするとコンパイルエラーになる
// 各状態で必要なpropsだけを強制でき、不整合な組み合わせを型レベルで防止する
// if (props.status === "loading")の後のブロックでは、TypeScriptが自動的に型を絞り込む
type WeatherPageViewProps =
  | { status: "loading" }
  | { status: "error"; is5xx: boolean }
  | {
      status: "success";
      prefectureName: string;
      data: WeatherForecastResponse;
    };

// ガードパターンで条件分岐
// loading → error → success の順に早期return
// if/else if/elseのネストではなく、ガード節で先に異常系を処理して抜けるように
//
// 各状態のレンダリングが独立したブロックになり、読みやすいかも
// 最後に残るreturnが正常系であることが自明になる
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
          <AlertTitle className="text-center">{props.is5xx ? "サーバーエラー" : "エラー"}</AlertTitle>
          <AlertDescription className="justify-items-center text-center">
            {props.is5xx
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

  // APIが返すUnixタイムスタンプは各予報データで一意のもの
  // 配列のindexではなく、意味のある一意な値をReactのkeyに使う
  // これによって、リスト更新時の差分検出が正確になる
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
