import { http, HttpResponse } from "msw";
import type { Todo } from "@/types/todo";

const initialTodos: Todo[] = [
  { id: "1", text: "Learn Testing", completed: false },
  { id: "2", text: "Write Tests", completed: true },
];

let mockTodos = [...initialTodos];

export const resetTodos = () => {
  mockTodos = [...initialTodos];
};

export const handlers = [
  http.get("/api/todos", () => {
    return HttpResponse.json(mockTodos);
  }),

  // TODO: Add a POST handler for /api/todos
  // It should read the request body, create a new todo, add it to mockTodos, and return it

  // TODO: Add a PUT handler for /api/todos
  // It should toggle the completed status of the todo with the given id

  // TODO: Add a DELETE handler for /api/todos
  // It should remove the todo with the given id from mockTodos
];
