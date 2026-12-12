import { describe, it, expect, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./renderApp";
import { mockApi } from "./mockApi";

describe("client-side routing", () => {
  beforeEach(() => {
    mockApi();
  });

  it("renders the home page with store info from the API", async () => {
    renderApp("/");
    expect(await screen.findByRole("heading", { name: "Coffee R Us" })).toBeInTheDocument();
    expect(screen.getByText("The go to store for your coffee needs")).toBeInTheDocument();
    expect(screen.getByText("Call us: 555-5555")).toBeInTheDocument();
  });

  it("shows links to every page and marks the current one", async () => {
    renderApp("/shop");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Shop" })).toHaveAttribute("href", "/shop");
    expect(screen.getByRole("link", { name: "Admin Portal" })).toHaveAttribute("href", "/admin");
    expect(screen.getByRole("link", { name: "Shop" })).toHaveAttribute("aria-current", "page");
    // Wait for the page's data so nothing updates after the test ends.
    await screen.findByRole("searchbox", { name: "Search products" });
  });

  it("navigates between pages when links are clicked", async () => {
    const user = userEvent.setup();
    renderApp("/");
    await screen.findByRole("heading", { name: "Coffee R Us" });

    await user.click(screen.getByRole("link", { name: "Shop" }));
    expect(await screen.findByRole("searchbox", { name: "Search products" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Admin Portal" }));
    expect(await screen.findByRole("heading", { name: "Admin Portal" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Home" }));
    expect(await screen.findByRole("heading", { name: "Coffee R Us" })).toBeInTheDocument();
  });

  it("shows a not-found page for unknown URLs", async () => {
    renderApp("/does-not-exist");
    expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to Home" })).toHaveAttribute("href", "/");
  });
});
