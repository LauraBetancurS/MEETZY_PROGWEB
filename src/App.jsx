import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";


function App() {
  return (
    <Routes>
      {/* Tu página principal es el dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
     
    </Routes>
  );
}

export default App;
