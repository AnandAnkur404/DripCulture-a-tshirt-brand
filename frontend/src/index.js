import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store";
import { fetchMe } from "./store/slices/authSlice";
import "./index.css";
import App from "./App";

// On boot, if not coming back from OAuth callback, check existing session
if (!window.location.hash?.includes("session_id=")) {
  store.dispatch(fetchMe());
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
