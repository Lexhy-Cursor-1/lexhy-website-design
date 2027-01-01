import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TaxMap } from "@/components/lexhy/voyage/tax-map";

afterEach(cleanup);

describe("Additional APAC estate-tax benchmarks", () => {
  it("distinguishes Australia’s lack of estate tax from other inherited-asset taxes", () => {
    render(<TaxMap />);
    fireEvent.click(screen.getByRole("button", { name: "Australia" }));
    expect(screen.getByRole("heading", { name: "Australia · None" })).toBeInTheDocument();
    expect(screen.getByText(/Inherited assets may still carry capital-gains/)).toBeInTheDocument();
  });
  it("shows New Zealand’s abolition date rather than a marginal rate", () => {
    render(<TaxMap />);
    fireEvent.click(screen.getByRole("button", { name: "New Zealand" }));
    expect(screen.getByRole("heading", { name: "New Zealand · Abolished" })).toBeInTheDocument();
    expect(screen.getByText(/17 December 1992/)).toBeInTheDocument();
  });
  it("applies the Philippines benchmark to the net taxable estate", () => {
    render(<TaxMap />);
    fireEvent.click(screen.getByRole("button", { name: "Philippines" }));
    expect(screen.getByRole("heading", { name: "Philippines · 6%" })).toBeInTheDocument();
    expect(screen.getByText("Estate tax on the net taxable estate")).toBeInTheDocument();
  });
});