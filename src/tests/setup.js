import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

afterEach(() => {
  cleanup(); // unmount whatever the last test rendered
  vi.unstubAllGlobals(); // put the real fetch back
});
