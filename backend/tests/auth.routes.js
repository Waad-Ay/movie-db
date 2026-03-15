import { describe, test, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import express from "express";
import authRouter from "../routes/auth.routes.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";

vi.mock("../db.js", () => ({
  pool: {
    query: vi.fn(),
  },
}));

vi.mock("bcryptjs");
vi.mock("jsonwebtoken");

const app = express();
app.use(express.json());
app.use("/api/user", authRouter);

describe("Auth Routes - Login", () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("POST /api/user/login - user not found", async () => {

    pool.query.mockResolvedValueOnce({ rows: [] });

    const res = await request(app)
      .post("/api/user/login")
      .send({
        email: "test@test.com",
        password: "123456"
      });

    expect(res.status).toBe(400);

    expect(res.body.message).toBe("User not found");

  });

  test("POST /api/user/login - wrong password", async () => {

    const fakeUser = {
      id: 1,
      username: "testuser",
      email: "test@test.com",
      password: "hashedpassword",
      role: "user"
    };

    pool.query.mockResolvedValueOnce({ rows: [fakeUser] });

    bcrypt.compare.mockResolvedValue(false);

    const res = await request(app)
      .post("/api/user/login")
      .send({
        email: "test@test.com",
        password: "wrongpassword"
      });

    expect(res.status).toBe(401);

    expect(res.body.message).toBe("Wrong password");

  });

  test("POST /api/user/login - success", async () => {

    const fakeUser = {
      id: 1,
      username: "testuser",
      email: "test@test.com",
      password: "hashedpassword",
      role: "user"
    };

    pool.query.mockResolvedValueOnce({ rows: [fakeUser] });

    bcrypt.compare.mockResolvedValue(true);

    jwt.sign.mockReturnValue("fakeToken");

    const res = await request(app)
      .post("/api/user/login")
      .send({
        email: "test@test.com",
        password: "123456"
      });

    expect(res.status).toBe(200);

    expect(res.body.token).toBe("fakeToken");

    expect(res.body.user.email).toBe("test@test.com");

  });

});