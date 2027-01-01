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
  it("shows Thailand’s 10% inheritance tax with the 5% rate for direct family", () => {
    render(<TaxMap />);
    fireEvent.click(screen.getByRole("button", { name: "Thailand" }));
    expect(screen.getByRole("heading", { name: "Thailand · 10%" })).toBeInTheDocument();
    expect(screen.getByText(/5% for ascendants and descendants; spouses are exempt/)).toBeInTheDocument();
  });
  it("treats Vietnam’s 10% as income tax on inheritances above VND20 million", () => {
    render(<TaxMap />);
    fireEvent.click(screen.getByRole("button", { name: "Vietnam" }));
    expect(screen.getByRole("heading", { name: "Vietnam · 10%" })).toBeInTheDocument();
    expect(screen.getByText(/above VND20 million/)).toBeInTheDocument();
  });
  it("covers 23 APAC jurisdictions, each with a published source", () => {
    render(<TaxMap />);
    expect(screen.getByRole("group", { name: "Tax jurisdictions" }).querySelectorAll("button")).toHaveLength(23);
    for (const name of ["Mainland China", "India", "Indonesia", "Malaysia", "Papua New Guinea"]) {
      fireEvent.click(screen.getByRole("button", { name }));
      expect(screen.getByRole("heading", { name: `${name} · None` })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Published source ↗" })).toHaveAttribute("href", expect.stringMatching(/^https:\/\//));
    }
  });
});
