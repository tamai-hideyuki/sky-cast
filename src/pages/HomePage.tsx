// トップページとして、遷移可能な都道府県一覧を表示する
import { Link } from "react-router-dom";
import { PREFECTURES } from "@/constants/prefecture";
import { Card, CardContent } from "@/components/ui/card";

// asChileにしとくか、propsをどうするかで悩んでいる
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
