import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import ValenciaPhasesPage from "./pages/ValenciaPhasesPage";
import HalfCutFloorPlanPage from "./pages/HalfCutFloorPlanPage";
import Interior3DPage from "./pages/Interior3DPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="valencia" element={<ValenciaPhasesPage />} />
          <Route path="floorplan" element={<HalfCutFloorPlanPage />} />
          <Route path="interior" element={<Interior3DPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
