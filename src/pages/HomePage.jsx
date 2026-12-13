import SearchBar from '../components/SearchBar';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTasks } from '../context/TaskContext';

const FILTERS = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'Активные' },
  { id: 'completed', label: 'Выполненные' },
];

/**
 * Главная страница со всеми видимыми задачами, формой, поиском и фильтрами.
 */
function HomePage() {
  const { visibleTasks, filteredTasks, filter, setFilter, searchQuery } =
    useTasks();

  const emptyMessage =
    visibleTasks.length === 0
      ? 'Активных задач нет'
      : searchQuery.trim()
        ? `По запросу «${searchQuery.trim()}» задачи не найдены`
        : 'Нет задач в выбранном фильтре';

  return (
    <section>
      <TaskForm />

      <div className="controls-panel">
        <SearchBar />

        <div className="filter-bar" role="group" aria-label="Фильтр задач">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`filter-btn ${filter === item.id ? 'is-active' : ''}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <TaskList tasks={filteredTasks} emptyMessage={emptyMessage} />
    </section>
  );
}

export default HomePage;
