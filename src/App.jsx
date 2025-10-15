// import "./App.css";
import "./main.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignIn from "../src/auth/SignIn.jsx";
import SignUp from "../src/auth/SignUp.jsx";
import ChatInterface from "./Pages/Chat/ChatInterface.jsx";
import PrivateRoute from "./wrapper/PrivateRoute";
import Home from "./Pages/Home/Home"; // ← make sure you import Home

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route
          path="/chats"
          element={
            <PrivateRoute>
              <ChatInterface />
            </PrivateRoute>
          }
        />
        {/* Private route for Home */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
