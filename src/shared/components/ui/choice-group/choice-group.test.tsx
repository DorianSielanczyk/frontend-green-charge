import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ChoiceGroup } from "./choice-group";

const options = [
  { value: "1", label: "One" },
  { value: "2", label: "Two" },
];

describe("ChoiceGroup", () => {
  it("renders a radio group with the legend as its name", () => {
    render(
      <ChoiceGroup
        legend="Pick one"
        name="test"
        options={options}
        value="1"
        onChange={vi.fn()}
      />,
    );

    expect(screen.getByRole("group", { name: "Pick one" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "One" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Two" })).not.toBeChecked();
  });

  it("calls onChange with the value of the clicked option", () => {
    const onChange = vi.fn();
    render(
      <ChoiceGroup
        legend="Pick one"
        name="test"
        options={options}
        value="1"
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByRole("radio", { name: "Two" }));

    expect(onChange).toHaveBeenCalledWith("2");
  });
});
