import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, test, expect, vi, beforeEach } from "vitest";
import Header from "../components/Header";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate
  };
});

describe("Header", () => {

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  test("should render MovieVerse logo", async () => {

    global.fetch = vi.fn().mockResolvedValue({
      json: async () => []
    });

    render(
      React.createElement(
        BrowserRouter,
        null,
        React.createElement(Header)
      )
    );

    expect(screen.getByText("MovieVerse")).toBeInTheDocument();

  });

  test("should logout when logout button clicked", async () => {

    localStorage.setItem("token","123");

    global.fetch = vi.fn().mockResolvedValue({
      json: async () => []
    });

    render(
      React.createElement(
        BrowserRouter,
        null,
        React.createElement(Header)
      )
    );

    fireEvent.click(screen.getByText("Logout"));

    expect(localStorage.getItem("token")).toBe(null);

  });

});