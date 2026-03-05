# Assignment 4

#### E2E / Integration Testing

---

Time for some more testing. We are going to focus on testing the UI this week. We will be using [react-testing-library](https://testing-library.com/docs/react-testing-library/intro/) and [MSW (Mock Service Worker)](https://mswjs.io/) to create integration tests and [Playwright](https://playwright.dev/) to create E2E tests.

**Group size**: 1 person

---

## The Assignment

Use this template repository as a starting point for this assignment.

Run the following commands to get started:

`bun install`

And here are some other helpful commands defined in `package.json`:

`bun run dev` (for development)

`bun run build` (to build production version)

`bun run start` (to serve production version of the application)

`bun run test:e2e` (to run Playwright)

`bun run test` (to run vitest)

---

## Part 1: Playwright E2E Tests

Write Playwright E2E tests in `e2e/todo.spec.ts`. An example test is already provided.

- Write a test that validates the TODO list is empty when the page first loads
- Write a test that adds a new item to the list
- Write a test that adds a second item to the list and verifies both are visible
- Write a test that marks a todo item as completed (checkbox toggle)
- Write a test that removes an item from the list
- Write a test that uses the search input to filter todos
- Write a test that shows "No todos found" when search has no matches

---

## Part 2: Integration Tests with MSW

Create integration tests using react-testing-library with MSW to mock the API.

The MSW setup is already in place in `mocks/` and `integration/setup.ts`. An example test is provided in `integration/TodoList.test.tsx`.

### Step 1: Complete the MSW handlers

Open `mocks/handlers.ts` and implement the missing handlers:

- Add a `POST` handler for `/api/todos` that creates and returns a new todo
- Add a `PUT` handler for `/api/todos` that toggles the completed status
- Add a `DELETE` handler for `/api/todos` that removes a todo

### Step 2: Write integration tests

Add the following tests to `integration/TodoList.test.tsx`:

- Write a test that asserts that the loading state is displayed initially
- Write a test that asserts that todos are displayed after loading (the mock data in `handlers.ts` has two items)
- Write a test that adds a new todo item
- Write a test that removes a todo item
- Write a test that toggles a todo item's completed status
- Write a test that filters todos using the search input
- Write a test that shows "No todos found" when search has no matches
- Write a test that displays an error message when the API returns a server error (use `server.use()` to override the handler)
- Write a test that displays an error message on network failure

---

## Part 3: GitHub Actions

Create a GitHub Actions workflow (`.github/workflows/tests.yml`) that runs on every push and pull request.

The workflow should have **two separate jobs** that run in parallel:

1. **Integration tests** — runs `bun run test`
2. **E2E tests** — runs `bun run test:e2e` (remember to install Playwright browsers in CI)

---

## Handin

Your solution should have:

- All the Playwright E2E test cases described above
- All the integration test cases described above
- Completed MSW handlers in `mocks/handlers.ts`
- A GitHub Actions workflow with two parallel jobs (integration tests and E2E tests)

If you want to add additional tests, feel free to do so.

Good luck and have fun :)
