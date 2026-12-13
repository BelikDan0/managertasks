import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { TaskProvider, useTasks } from './context/TaskContext';
import FavoritesPage from './pages/FavoritesPage';
import HiddenPage from './pages/HiddenPage';
import HomePage from './pages/HomePage';
import './App.css';

function TaskManagerLayout() {
  const { visibleTasks, favoriteTasks, hiddenTasks, completedCount } =
    useTasks();

  return (
    <div className="app-wrapper">
      <main className="app-card">
        <header className="app-header">
          <div>
            <h1>Менеджер задач</h1>
            <p className="app-subtitle">
              Управляйте задачами, избранным и скрытыми записями
            </p>
          </div>
          <div className="task-stats">
            <span className="stat-pill">Всего: {visibleTasks.length}</span>
            <span className="stat-pill stat-pill--done">
              Выполнено: {completedCount}
            </span>
          </div>
        </header>

        <nav className="app-nav" aria-label="Навигация по разделам">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-tab ${isActive ? 'is-active' : ''}`
            }
          >
            Все задачи
            <span className="nav-count">{visibleTasks.length}</span>
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `nav-tab ${isActive ? 'is-active' : ''}`
            }
          >
            Избранное
            <span className="nav-count">{favoriteTasks.length}</span>
          </NavLink>
          <NavLink
            to="/hidden"
            className={({ isActive }) =>
              `nav-tab ${isActive ? 'is-active' : ''}`
            }
          >
            Скрытые задачи
            <span className="nav-count">{hiddenTasks.length}</span>
          </NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/hidden" element={<HiddenPage />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <TaskManagerLayout />
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;
