import { render, screen } from "@testing-library/react";

function TestComponent() {
  return <button>Login</button>;
}

test("renders login button", () => {
  render(<TestComponent />);
  const button = screen.getByText("Login");
  expect(button).toBeInTheDocument();
});