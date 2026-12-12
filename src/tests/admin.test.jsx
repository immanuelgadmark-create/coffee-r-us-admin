import { describe, it, expect, beforeEach } from "vitest";
import { screen, within, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./renderApp";
import { mockApi } from "./mockApi";
import { API_URL } from "../api";

// All recorded fetch calls that used a given HTTP method.
const callsWith = (fetchMock, method) =>
  fetchMock.mock.calls.filter(([, options]) => options?.method === method);

describe("Admin portal", () => {
  let fetchMock;

  beforeEach(() => {
    fetchMock = mockApi();
  });

  async function openAdmin() {
    renderApp("/admin");
    // Wait for the product list so the page is fully loaded.
    await screen.findByRole("heading", { name: "Manage Products" });
  }

  it("reads: lists the existing products with their prices", async () => {
    await openAdmin();
    expect(screen.getByText("Vanilla Bean")).toBeInTheDocument();
    expect(screen.getByLabelText("Price for House Blend")).toHaveValue(12);
  });

  it("validates the form and sends nothing when fields are empty", async () => {
    const user = userEvent.setup();
    await openAdmin();

    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Description is required")).toBeInTheDocument();
    expect(screen.getByText("Origin is required")).toBeInTheDocument();
    expect(screen.getByText("Enter a price greater than 0")).toBeInTheDocument();
    expect(callsWith(fetchMock, "POST")).toHaveLength(0);
  });

  it("creates: POSTs a new product, clears the form and lists the product", async () => {
    const user = userEvent.setup();
    await openAdmin();

    await user.type(screen.getByLabelText("Coffee Name"), "Test Roast");
    await user.type(screen.getByLabelText("Description"), "Just a test");
    await user.type(screen.getByLabelText("Origin"), "Peru");
    await user.type(screen.getByLabelText("Price"), "9.5");
    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(await screen.findByText("Product added!")).toBeInTheDocument();

    const [post] = callsWith(fetchMock, "POST");
    expect(post[0]).toBe(`${API_URL}/coffee`);
    expect(JSON.parse(post[1].body)).toEqual({
      name: "Test Roast",
      description: "Just a test",
      origin: "Peru",
      price: 9.5,
    });

    expect(screen.getByLabelText("Coffee Name")).toHaveValue("");
    expect(screen.getByText("Test Roast")).toBeInTheDocument();
  });

  it("updates: PATCHes only the price of a product", async () => {
    const user = userEvent.setup();
    await openAdmin();

    const priceInput = screen.getByLabelText("Price for Vanilla Bean");
    await user.clear(priceInput);
    await user.type(priceInput, "11.25");
    const row = screen.getByText("Vanilla Bean").closest("li");
    await user.click(within(row).getByRole("button", { name: "Save price" }));

    expect(await screen.findByText("Saved")).toBeInTheDocument();
    const [patch] = callsWith(fetchMock, "PATCH");
    expect(patch[0]).toBe(`${API_URL}/coffee/1`);
    expect(JSON.parse(patch[1].body)).toEqual({ price: 11.25 });
  });

  it("does not send a PATCH when the price is invalid", async () => {
    const user = userEvent.setup();
    await openAdmin();

    await user.clear(screen.getByLabelText("Price for Vanilla Bean"));
    const row = screen.getByText("Vanilla Bean").closest("li");
    await user.click(within(row).getByRole("button", { name: "Save price" }));

    expect(within(row).getByText("Enter a valid price")).toBeInTheDocument();
    expect(callsWith(fetchMock, "PATCH")).toHaveLength(0);
  });

  it("deletes: sends DELETE and removes the product from the list", async () => {
    const user = userEvent.setup();
    await openAdmin();

    const row = screen.getByText("House Blend").closest("li");
    await user.click(within(row).getByRole("button", { name: "Delete" }));

    await waitFor(() =>
      expect(screen.queryByText("House Blend")).not.toBeInTheDocument()
    );
    const [del] = callsWith(fetchMock, "DELETE");
    expect(del[0]).toBe(`${API_URL}/coffee/2`);
  });

  it("keeps the product and shows an error when the server rejects a delete", async () => {
    const user = userEvent.setup();
    await openAdmin();

    // From now on every request fails with a server error.
    fetchMock.mockImplementation(() =>
      Promise.resolve({ ok: false, status: 500, json: () => Promise.resolve({}) })
    );

    const row = screen.getByText("Vanilla Bean").closest("li");
    await user.click(within(row).getByRole("button", { name: "Delete" }));

    expect(await within(row).findByText("Could not delete the product")).toBeInTheDocument();
    expect(screen.getByText("Vanilla Bean")).toBeInTheDocument();
  });
});
