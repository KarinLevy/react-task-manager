import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import TaskForm from "./TaskForm"

describe("TaskForm", () => {
  it("calls onAddTask with input text when button is clicked", () => {
    const mockAddTask = vi.fn()

    render(<TaskForm onAddTask={mockAddTask} />)

    const input = screen.getByPlaceholderText("כתבי משימה...")
    const button = screen.getByText("הוספה")

    fireEvent.change(input, { target: { value: "משימה חדשה" } })
    fireEvent.click(button)

    expect(mockAddTask).toHaveBeenCalledWith("משימה חדשה")
    expect(mockAddTask).toHaveBeenCalledTimes(1)
  })
})