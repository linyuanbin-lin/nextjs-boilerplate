import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home", () => {
  beforeEach(() => {
    render(<Home />);
  });

  it("renders the Next.js logo with accessible alt text", () => {
    const logo = screen.getByAltText("Next.js logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/next.svg");
  });

  it("renders the getting-started heading", () => {
    expect(
      screen.getByRole("heading", {
        name: /to get started, edit the page\.tsx file\./i,
      })
    ).toBeInTheDocument();
  });

  it("links to the Templates and Learning resources", () => {
    const templates = screen.getByRole("link", { name: "Templates" });
    expect(templates).toHaveAttribute(
      "href",
      expect.stringContaining("https://vercel.com/templates")
    );

    const learning = screen.getByRole("link", { name: "Learning" });
    expect(learning).toHaveAttribute(
      "href",
      expect.stringContaining("https://nextjs.org/learn")
    );
  });

  it("renders the Deploy Now call-to-action opening in a new tab", () => {
    const deploy = screen.getByRole("link", { name: /deploy now/i });
    expect(deploy).toHaveAttribute(
      "href",
      expect.stringContaining("https://vercel.com/new")
    );
    expect(deploy).toHaveAttribute("target", "_blank");
    expect(deploy).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders the Documentation link pointing to the Next.js docs", () => {
    const docs = screen.getByRole("link", { name: "Documentation" });
    expect(docs).toHaveAttribute(
      "href",
      expect.stringContaining("https://nextjs.org/docs")
    );
    expect(docs).toHaveAttribute("target", "_blank");
  });

  it("renders the Vercel logomark", () => {
    expect(screen.getByAltText("Vercel logomark")).toBeInTheDocument();
  });
});
