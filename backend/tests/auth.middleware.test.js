import { describe, test, expect, vi } from "vitest";
import jwt from "jsonwebtoken";
import { protect } from "../middleware/auth.middleware.js";

describe("Auth Middleware - protect", () => {

  test("should return 401 if no token provided", () => {

    const req = {
      headers: {}
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn()
    };

    const next = vi.fn();

    protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);

  });


  test("should return 401 if token invalid", () => {

    const req = {
      headers: {
        authorization: "Bearer invalidtoken"
      }
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn()
    };

    const next = vi.fn();

    vi.spyOn(jwt, "verify").mockImplementation(() => {
      throw new Error("Invalid token");
    });

    protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);

  });


  test("should call next if token valid", () => {

    const req = {
      headers: {
        authorization: "Bearer validtoken"
      }
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn()
    };

    const next = vi.fn();

    vi.spyOn(jwt, "verify").mockReturnValue({
      id: 1,
      role: "admin"
    });

    protect(req, res, next);

    expect(next).toHaveBeenCalled();

  });

});