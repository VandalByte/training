import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import DepartmentForm from "./DepartmentForm";

describe("DepartmentForm", () => {
  test("renders the department selection label and dropdown", () => {
    render(<DepartmentForm />);
    
    const label = screen.getByText(/Department Name:/i);
    expect(label).toBeInTheDocument();
    
    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();
  });

  test("updates the displayed text when a department is selected", () => {
    render(<DepartmentForm />);
    
    const select = screen.getByRole("combobox");
    
    fireEvent.change(select, { target: { value: "IT" } });
    
    expect(select.value).toBe("IT");
    expect(screen.getByText(/Selected Department: IT/i)).toBeInTheDocument();
  });

});