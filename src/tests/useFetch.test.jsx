import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import { mockApi } from "./mockApi";

describe("useFetch", () => {
  beforeEach(() => {
    mockApi();
  });

  it("starts in a loading state, then returns the data", async () => {
    const { result } = renderHook(() => useFetch(`${API_URL}/store_info`));
    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeNull();

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data[0].name).toBe("Coffee R Us");
    expect(result.current.error).toBeNull();
  });

  it("reports an error when the server answers with a failure status", async () => {
    const { result } = renderHook(() => useFetch(`${API_URL}/missing`));

    await waitFor(() => expect(result.current.error).toBe("Request failed (404)"));
    expect(result.current.data).toBeNull();
  });
});
