# Task Manager App

## About the Project
A simple task manager built with React 19 + Vite.  
The app has a full Hebrew interface (RTL layout) and supports light/dark mode.

**Main features:**
- Add new tasks.
- Mark tasks as completed / undo.
- Edit task text.
- Delete individual tasks.
- Clear all completed tasks at once.
- Filter by: All / Active / Completed.
- Show count of active tasks.
- Dark/light mode toggle (persisted).
- All data saved in browser LocalStorage.

Data persists between page reloads but is stored only in the current browser.

## Bonus Features
- **Clear Completed**: A dedicated button that removes all completed tasks in a single action.
- **Unit Testing**: Implemented unit tests for 2 components using **Vitest** and **React Testing Library** to verify core functionality.
- **Dark Mode Support**: A light/dark theme toggle with user preference persisted in LocalStorage.

---

## Running the project locally

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Move into the project folder:
   ```bash
   cd react-task-manager
   ```

3. Install the project dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser at the address shown in the terminal.

---

## Components Overview
1. **App**:Main component that manages tasks state, filtering, dark mode, LocalStorage persistence, and core logic (add, toggle, delete, edit, clear completed).
2. **TaskForm**:Input form for creating new tasks (text field + add button).
3. **TaskList**:Renders the filtered list of tasks or shows "No tasks to display" message in Hebrew when empty.
4. **TaskItem**:Single task row – includes checkbox, text (strikethrough when completed), edit/delete buttons, and inline editing mode.
5. **FilterBar**:Three filter buttons (All / Active / Completed) with active filter highlighting.

---

## Known limitations
1. Tasks are stored only in LocalStorage, so they are not synced across different devices or browsers.
2. No backend, database, server, or user authentication — all data is stored locally and tasks are not tied to specific users.
3. Designed specifically for Hebrew (RTL layout) — not tested with LTR languages.
4. No handling for cases where LocalStorage is full or blocked (e.g. private/incognito browsing mode).