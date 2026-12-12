import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "../App";

// Renders the whole app starting at a given URL, without a real browser.
export function renderApp(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}
