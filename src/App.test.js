import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
});

test("renders todo app heading", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /tasks/i })).toBeInTheDocument();
});

test("adds a new todo", async () => {
  render(<App />);

  const input = screen.getByPlaceholderText(/what needs to be done/i);
  await act(async () => {
    await userEvent.type(input, "Buy groceries");
    await userEvent.click(screen.getByRole("button", { name: /add todo/i }));
  });

  expect(screen.getByText("Buy groceries")).toBeInTheDocument();
});
