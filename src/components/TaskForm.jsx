import { useState } from "react"

export default function TaskForm({ onAddTask }) {
  const [text, setText] = useState("")

  function handleAdd() {
    if (!text.trim()) return
    onAddTask(text)
    setText("")
  }

  return (
    <div className="form-row">
      <input
        className="task-input"
        aria-label="תיאור משימה חדשה"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="כתבי משימה..."
      />
      <button className="btn btn-primary" aria-label="הוספת משימה" onClick={handleAdd}>
        הוספה
      </button>
    </div>
  )
}