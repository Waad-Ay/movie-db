import { describe, test, expect, vi } from "vitest";
import allowed from "../middleware/role.middleware.js";

describe("Role Middleware", () => {

  test("should block user if role not allowed", () => {

    const req = {
      user: { role: "user" }
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn()
    };

    const next = vi.fn();

    const middleware = allowed("admin");

    middleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);

  });

  test("should allow admin role", () => {

    const req = {
      user: { role: "admin" }
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn()
    };

    const next = vi.fn();

    const middleware = allowed("admin");

    middleware(req, res, next);

    expect(next).toHaveBeenCalled();

  });

});