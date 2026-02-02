import { Routes, Route } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { WeatherPage } from "@/pages/WeatherPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:prefectureEn" element={<WeatherPage />} />
    </Routes>
  );
};

export default App;
