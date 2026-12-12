import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App.jsx";

describe("ARTEMIS development screen", () => {
  it("renders the application title and initialization status", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "ARTEMIS Veterinary Visualization",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Frontend environment initialized",
    );
  });
});
