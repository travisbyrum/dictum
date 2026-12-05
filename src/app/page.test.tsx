import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import Home from "./page";

afterEach(cleanup);

test("shows worklist and create study tabs", () => {
  render(<Home />);

  expect(screen.getByRole("tab", { name: /worklist/i })).toBeDefined();
  expect(screen.getByRole("tab", { name: /create study/i })).toBeDefined();
  expect(screen.queryByText("RADIOLOGY")).toBeNull();
  expect(screen.getByText(/do not enter real patient information/i)).toBeDefined();
});

test("moves between views with the tab arrow keys", () => {
  render(<Home />);

  fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });

  expect(
    screen.getByRole("tab", { name: /create study/i }).getAttribute("aria-selected"),
  ).toBe("true");
});

test("switches between light and dark themes", () => {
  render(<Home />);

  const darkModeButton = screen.getByRole("button", { name: "Dark mode" });
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(darkModeButton.getAttribute("aria-pressed")).toBe("true");

  fireEvent.click(darkModeButton);

  expect(document.documentElement.dataset.theme).toBe("light");
  expect(darkModeButton.getAttribute("aria-pressed")).toBe("false");

  fireEvent.click(darkModeButton);

  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(darkModeButton.getAttribute("aria-pressed")).toBe("true");
});

test("uses responsive utility classes for narrow worklists and forms", () => {
  render(<Home />);

  const worklistPanel = screen.getByRole("tabpanel", {
    name: /worklist/i,
  });

  expect(worklistPanel.className).toContain("max-[700px]:flex");
  expect(worklistPanel.className).toContain("max-[700px]:flex-col");

  fireEvent.click(screen.getByRole("tab", { name: /create study/i }));

  const createPanel = screen.getByRole("tabpanel", {
    name: /create study/i,
  });
  expect(createPanel.querySelector("form > div")?.className).toContain(
    "max-[700px]:grid-cols-1",
  );
});

test("creates a study using patient ID and accession number", () => {
  render(<Home />);

  fireEvent.click(screen.getByRole("tab", { name: /create study/i }));
  fireEvent.change(screen.getByPlaceholderText("Enter patient ID"), {
    target: { value: "LOCAL-204" },
  });
  fireEvent.change(
    screen.getByPlaceholderText("Enter accession number"),
    { target: { value: "ACC-LOCAL-204" } },
  );
  fireEvent.click(screen.getByRole("button", { name: /add to worklist/i }));

  expect(
    screen.getByRole("tab", { name: /worklist/i }).getAttribute("aria-selected"),
  ).toBe("true");
  expect(screen.getAllByText("LOCAL-204").length).toBeGreaterThan(0);
  expect(screen.getAllByText("ACC-LOCAL-204").length).toBeGreaterThan(0);
});

test("rejects an accession number already in the worklist", () => {
  render(<Home />);

  fireEvent.click(screen.getByRole("tab", { name: /create study/i }));
  fireEvent.change(screen.getByPlaceholderText("Enter patient ID"), {
    target: { value: "LOCAL-205" },
  });
  fireEvent.change(
    screen.getByPlaceholderText("Enter accession number"),
    { target: { value: "ACC-260412-0841" } },
  );
  fireEvent.click(screen.getByRole("button", { name: /add to worklist/i }));

  expect(
    screen.getByText("That accession number is already on this worklist."),
  ).toBeDefined();
});

test("saves a text-only dictation draft for the selected study", () => {
  render(<Home />);

  fireEvent.change(
    screen.getByRole("textbox", {
      name: /dictation draft for ACC-260412-0841/i,
    }),
    { target: { value: "Synthetic draft text." } },
  );
  fireEvent.click(screen.getByRole("button", { name: /save draft/i }));

  expect(screen.getAllByText("Draft saved").length).toBeGreaterThan(0);
  expect(
    screen.getByText(
      "Draft stays in this page session and is not transmitted.",
    ),
  ).toBeDefined();
});
