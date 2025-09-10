import { BrowserRouter, Routes, Route } from "react-router-dom";
import ActivityPage from "./pages/ActivityPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import ReportPage from "./pages/ReportPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/activity" element={<ActivityPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/report" element={<ReportPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;