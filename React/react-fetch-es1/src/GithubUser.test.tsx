import { render, screen } from "@testing-library/react";
import GithubUser from "./GithubUser";

describe("GithubUser", () => {
  test("renders fetched user", async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            login: "octocat",
            name: "The Octocat",
            avatar_url: "https://github.com/images/error/octocat_happy.gif",
          }),
      } as Response)
    );

    render(<GithubUser username="octocat" />);

    expect(await screen.findByText("The Octocat")).toBeInTheDocument();

    expect(await screen.findByText("octocat")).toBeInTheDocument();
  });
});