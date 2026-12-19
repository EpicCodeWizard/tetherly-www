import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";

import App from "./App.tsx";

export function render(url: string): string {
  return renderToString(
    <StaticRouter basename={import.meta.env.BASE_URL} location={url}>
      <App />
    </StaticRouter>,
  );
}
