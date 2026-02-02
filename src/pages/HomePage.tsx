// トップページとして、遷移可能な都道府県一覧を表示する
import { Link } from "react-router-dom";
import { PREFECTURES } from "@/constants/prefecture";
import { Card, CardContent } from "@/components/ui/card";

/**
 * 設計メモ：
 * - HomePage はリンク一覧として実装
 * - 現時点では Link を主、Card を装飾として扱う
 * - Card が遷移以外の操作を持つ場合は asChild を検討
 * - Card の再利用が発生した場合は props コンポーネント化を検討
 */
export const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold mb-4">天気予報</h1>
      <div className="flex flex-col gap-2 w-full max-w-md">
        {PREFECTURES.map((prefecture) => (
          <Link key={prefecture.nameEn} to={`/${prefecture.nameEn}`}>
            <Card className="hover:bg-accent transition-colors cursor-pointer">
              <CardContent className="p-4 text-center">
                <span className="text-lg">{prefecture.nameJa}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};
