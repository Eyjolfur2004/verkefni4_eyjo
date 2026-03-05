import { beforeAll, afterEach, afterAll } from "vitest";
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { server } from "../mocks/server";
import { resetTodos } from "../mocks/handlers";

// Start the MSW server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));

// Reset handlers and clean up DOM between tests
afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetTodos();
});

// Clean up after all tests
afterAll(() => server.close());
