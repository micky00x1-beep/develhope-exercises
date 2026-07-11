import { render, screen } from "@testing-library/react";
import UncontrolledLogin from "./UncontrolledLogin";

describe("UncontrolledLogin", () => {
  test("renders the login form", () => {
    render(<UncontrolledLogin />);

    expect(
      screen.getByPlaceholderText("Email")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Password")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Login" })
    ).toBeInTheDocument();
  });
});