import { useEffect, useState } from "react"
import TaskForm from "./components/TaskForm"
import FilterBar from "./components/FilterBar"
import TaskList from "./components/TaskList"

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks")
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  const [filter, setFilter] = useState("all")
    const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode")
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode))
    document.body.classList.toggle("dark-mode", darkMode)
  }, [darkMode])

  function addTask(text) {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    }
    setTasks([...tasks, newTask])
  }

  function toggleTask(id) {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  function editTask(id, newText) {
    setTasks(
      tasks.map(task => (task.id === id ? { ...task, text: newText } : task))
    )
  }

  function clearCompleted() {
    setTasks(tasks.filter(task => !task.completed))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed
    if (filter === "completed") return task.completed
    return true
  })

  const activeCount = tasks.filter(task => !task.completed).length

  return (
    <>
      <button
        id="theme_toggle_btn"
        aria-label="החלפת מצב תצוגה (בהיר/כהה)"
        onClick={() => setDarkMode(prev => !prev)}
        title="Dark Mode"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      <div className="app-shell" dir="rtl">
        <div className="app-card">
          <div className="app-header">
            <h1 className="app-title">מנהל משימות</h1>
            <p className="app-subtitle">משימות פעילות: {activeCount}</p>
          </div>

          <TaskForm onAddTask={addTask} />

          <div className="filters-row">
            <FilterBar filter={filter} setFilter={setFilter} />
          </div>

          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />

          <button className="btn btn-danger clear-completed" onClick={clearCompleted}>
            מחק משימות שהושלמו
          </button>
        </div>
      </div>
    </>
  )
}