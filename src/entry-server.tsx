import { renderToString } from "react-dom/server";
import App from "./App";

// Usado só no build (scripts/prerender.mjs): gera o HTML inicial da página para robôs que não executam JavaScript.
export function render() {
  return renderToString(<App />);
}
