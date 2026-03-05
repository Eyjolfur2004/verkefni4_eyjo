import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import TodoList from "@/app/components/TodoList";

// Use this to act like a user:
// import userEvent from "@testing-library/user-event";

// Use these to override MSW handlers for individual tests:
// import { http, HttpResponse } from "msw";
// import { server } from "../mocks/server";

describe("TodoList", () => {
  // Example test
  it("should show todos when the component is loaded", async () => {
    render(<TodoList />);

    // These are defined in mocks/handlers.ts
    const todo1 = await screen.findByText("Learn Testing");
    const todo2 = await screen.findByText("Write Tests");

    expect(todo1).toBeInTheDocument();
    expect(todo2).toBeInTheDocument();
  });

  // TODO: Add your UI tests here
});
