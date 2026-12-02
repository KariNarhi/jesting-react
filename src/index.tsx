import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./styles/gta-vi-theme.scss";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./createStore";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* Provider makes the Redux store available to every component below it (via the hooks). */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
