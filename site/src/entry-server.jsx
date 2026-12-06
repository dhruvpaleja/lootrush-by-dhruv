import { renderToString } from "react-dom/server";
import App, { CORRIDORS, HUB } from "./App.jsx";

export const routes = [{ path: "/", meta: HUB }, ...CORRIDORS.map((c) => ({ path: `/get-paid-in-usd/${c.slug}/`, meta: c }))];
export const render = (path) => renderToString(<App route={path} />);
