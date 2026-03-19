import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Employees from "./pages/Employees";
import EmployeeForm from "./pages/EmployeeForm";
import EmployeeDetail from "./pages/EmployeeDetail";
import { useState, useEffect } from "react";
import API from "./API/api";

function App() {
  const [auth, setAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("me/")
      .then(() => setAuth(true))
      .catch(() => setAuth(false))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setAuth={setAuth} />} />

        <Route
          path="/employees"
          element={auth ? <Employees /> : <Navigate to="/" />}
        />

        <Route
          path="/employees/add"
          element={auth ? <EmployeeForm /> : <Navigate to="/" />}
        />

        <Route
          path="/employees/:id"
          element={auth ? <EmployeeDetail /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;