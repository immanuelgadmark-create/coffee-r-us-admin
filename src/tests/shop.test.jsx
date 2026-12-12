import { describe, it, expect, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./renderApp";
import { mockApi } from "./mockApi";

describe("Shop page", () => {
  beforeEach(() => {
    mockApi();
  });

  it("lists every product returned by the API", async () => {
    renderApp("/shop");
    expect(await screen.findByRole("heading", { name: "Vanilla Bean" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "House Blend" })).toBeInTheDocument();
    expect(screen.getByText("Medium Roast, nutty flavor")).toBeInTheDocument();
    expect(screen.getByText("$10.00")).toBeInTheDocument();
  });

  it("filters products as the user types in the search box", async () => {
    const user = userEvent.setup();
    renderApp("/shop");
    await screen.findByRole("heading", { name: "Vanilla Bean" });

    await user.type(screen.getByRole("searchbox", { name: "Search products" }), "house");

    expect(screen.getByRole("heading", { name: "House Blend" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Vanilla Bean" })).not.toBeInTheDocument();
  });

  it("filters products by origin checkbox and restores them when unticked", async () => {
    const user = userEvent.setup();
    renderApp("/shop");
    await screen.findByRole("heading", { name: "Vanilla Bean" });

    await user.click(screen.getByRole("checkbox", { name: "Vietnam" }));
    expect(screen.getByRole("heading", { name: "House Blend" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Vanilla Bean" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("checkbox", { name: "Vietnam" }));
    expect(screen.getByRole("heading", { name: "Vanilla Bean" })).toBeInTheDocument();
  });

  it("combines the search text and the origin filter", async () => {
    const user = userEvent.setup();
    renderApp("/shop");
    await screen.findByRole("heading", { name: "Vanilla Bean" });

    await user.click(screen.getByRole("checkbox", { name: "Colombia" }));
    await user.type(screen.getByRole("searchbox", { name: "Search products" }), "house");

    expect(screen.getByText("No products found.")).toBeInTheDocument();
  });

  it("shows a message when nothing matches the search", async () => {
    const user = userEvent.setup();
    renderApp("/shop");
    await screen.findByRole("heading", { name: "Vanilla Bean" });

    await user.type(screen.getByRole("searchbox", { name: "Search products" }), "zzz");

    expect(screen.getByText("No products found.")).toBeInTheDocument();
  });
});
