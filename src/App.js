import { BrowserRouter, Routes, Route } from "react-router-dom";
import AskPage from "./pages/AskPage";
import YesPage from "./pages/YesPage";
import "./App.css";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AskPage />} />
        <Route path="/yes" element={<YesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
