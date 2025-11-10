import React from "react";
import ProductView from "./components/ProductView";

function App() { 
  const isAuthenticated = false; // replace with actual auth check

  return (
    <Router>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/products" /> : <AuthPage />} />
        <Route path="/products" element={isAuthenticated ? <ProductView /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
