import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Properties from "./pages/Properties";
import EditProperty from "./pages/EditProperty";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PropertyDetails from "./pages/PropertyDetails";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AddProperty from "./pages/AddProperty";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/properties" element={<Properties />} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        <Route path="/login" element={<Login />} />

        <Route path="/add-property" element={<ProtectedRoute><AddProperty /></ProtectedRoute>} />

        <Route path="/register" element={<Register />} />

        <Route path="/property/:id" element={<PropertyDetails />} />

        <Route path="/edit-property/:id" element={<ProtectedRoute><EditProperty /></ProtectedRoute>} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;