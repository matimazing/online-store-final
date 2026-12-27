import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { mockApi, renderApp } from "./testUtils.jsx";

describe("Theme and titles", () => {
  beforeEach(() => { mockApi(); });
  it("toggles and persists theme", async () => {
    const user = userEvent.setup();
    const view = renderApp("/login");
    const button = screen.getByRole("button", { name: "\u0422\u0451\u043c\u043d\u0430\u044f \u0442\u0435\u043c\u0430" });
    expect(document.documentElement.dataset.theme).toBe("light");
    await user.click(button);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("store_theme")).toBe("dark");
    view.unmount();
    renderApp("/login");
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
  it("updates page title on navigation", async () => {
    const user = userEvent.setup();
    renderApp("/login");
    expect(document.title).toBe("\u0412\u0445\u043e\u0434 | Online Store");
    await user.click(screen.getByRole("link", { name: "\u041a\u0430\u0442\u0430\u043b\u043e\u0433" }));
    expect(document.title).toBe("\u041a\u0430\u0442\u0430\u043b\u043e\u0433 | Online Store");
    expect(await screen.findByText("Fjallraven Backpack")).toBeInTheDocument();
  });
});
