import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import TaskItem from "./TaskItem"

describe("TaskItem", () => {
  it("calls onToggle when checkbox is clicked", () => {
    const mockToggle = vi.fn()

    const task = {
      id: "1",
      text: "Test task",
      completed: false,
    }

    render(
      <TaskItem
        task={task}
        onToggle={mockToggle}
        onDelete={() => {}}
        onEdit={() => {}}
      />
    )

    const checkbox = screen.getByRole("checkbox")
    fireEvent.click(checkbox)

    expect(mockToggle).toHaveBeenCalledWith("1")
  })
})