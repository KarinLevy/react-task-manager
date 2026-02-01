import { useState } from "react"

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  function handleSave() {
    if (!editText.trim()) return
    onEdit(task.id, editText)
    setIsEditing(false)
  }

  return (
    <li className="task-item">
      <input
        aria-label={`סימון המשימה "${task.text}" כהושלמה`}
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      {isEditing ? (
        <input
          className="task-input"
          aria-label="עריכת טקסט המשימה"
          value={editText}
          onChange={e => setEditText(e.target.value)}
        />
      ) : (
        <span className={`task-text ${task.completed ? "completed" : ""}`}>{task.text}</span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="icon-btn" aria-label="שמירת עריכת משימה" onClick={handleSave}>
              💾
            </button>
            <button
              className="icon-btn"
              aria-label="ביטול עריכת משימה"
              onClick={() => {
                setEditText(task.text)
                setIsEditing(false)
              }}
            >
              ✖
            </button>
          </>
        ) : (
          <button className="icon-btn" aria-label="עריכת משימה" onClick={() => setIsEditing(true)}>
            ✏️
          </button>
        )}

        <button className="icon-btn" aria-label="מחיקת משימה" onClick={() => onDelete(task.id)}>
          🗑
        </button>
      </div>
    </li>
  )
}