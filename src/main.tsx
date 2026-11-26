/*
  main.tsx
  Responsible: TODO - add the group member who owns this component

  Entry point of BU Dining Connect. Vite loads this file from index.html and
  it renders our App component into the <div id="root"> element.
*/

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
