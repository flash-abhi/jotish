import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import List from "./pages/List";
import Details from "./pages/Details";
import PhotoResult from "./pages/PhotoResult";
import BarGraph from "./pages/BarGraph";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";
function App() {
  const isAuth = localStorage.getItem("auth");

  return (
    <>
    <BrowserRouter>
    <ScrollToTop/>
      <Routes>
        <Route path="/" element={ <Login />}  />
        <Route path="/list" element={<ProtectedRoute><List /></ProtectedRoute>} />
        <Route path="/details/:id" element={<ProtectedRoute><Details /></ProtectedRoute>} />
        <Route path="/photo" element={<ProtectedRoute><PhotoResult /></ProtectedRoute>} />
        <Route path="/chart" element={<ProtectedRoute><BarGraph /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;