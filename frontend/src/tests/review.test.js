import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import Review from "../components/Review";

describe("Review Component", () => {

  test("should render author", () => {

    render(
      React.createElement(Review,{
        author:"Lana",
        content:"Great movie",
        rating:5
      })
    );

    expect(screen.getByText("Lana")).toBeInTheDocument();

  });

  test("should render review content", () => {

    render(
      React.createElement(Review,{
        author:"Lana",
        content:"Great movie",
        rating:5
      })
    );

    expect(screen.getByText("Great movie")).toBeInTheDocument();

  });

});