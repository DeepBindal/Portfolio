import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { NextUIProvider } from "@nextui-org/react";
import Background from "./components/Background.jsx"; // adjust the path to where you save it

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <NextUIProvider>
      <div className="dark isolate min-h-screen text-white">
        <Background />
        <App />
      </div>
    </NextUIProvider>
  </React.StrictMode>
);