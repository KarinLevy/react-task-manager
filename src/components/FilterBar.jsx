export default function FilterBar({ filter, setFilter }) {
  return (
    <>
      <button
        className={`btn btn-ghost ${filter === "all" ? "active-filter" : ""}`}
        onClick={() => setFilter("all")}
      >
        הכל
      </button>

      <button
        className={`btn btn-ghost ${filter === "active" ? "active-filter" : ""}`}
        onClick={() => setFilter("active")}
      >
        פעילות
      </button>

      <button
        className={`btn btn-ghost ${filter === "completed" ? "active-filter" : ""}`}
        onClick={() => setFilter("completed")}
      >
        הושלמו
      </button>
    </>
  )
}