import React from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard"
import Register from "./pages/Register"
import ProtectedRoute from "./Routes/ProtectedRoutes";

function App(){

  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" Component={Login}/>
      <Route path="/register" Component={Register}/>
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App