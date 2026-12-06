import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "./index.css";
import App, { routeFromPath } from "./App.jsx";

hydrateRoot(document.getElementById("root"), <StrictMode><App route={routeFromPath(location.pathname)} /></StrictMode>);
