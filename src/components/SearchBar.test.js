import { render, screen } from "@testing-library/react";
import SearchBar from "./SearchBar";

test("renders search input", () => {
  render(<SearchBar search="" setSearch={() => {}} />);
  
  const inputElement = screen.getByPlaceholderText("Search users...");
  
  expect(inputElement).toBeInTheDocument();
});