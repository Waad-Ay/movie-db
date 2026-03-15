import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi, global } from "vitest";
import Login from "../pages/Login";
import Home from "../pages/Home";
import { render, screen, fireEvent } from "@testing-library/react";

describe("Login Success", () => {
  it("Login success", () => {

    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            token: "123",
            user: { id: 1, email: "test@test.com" },
          }),
      }),
    );

    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByPlaceholderText("Email"), {
      target: { value: "test@test.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "123456" },
    });

    fireEvent.click(screen.getByText("Login"));

  });
});