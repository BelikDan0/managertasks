import { useTasks } from '../context/TaskContext';

/**
 * Поле поиска задач по названию в реальном времени.
 */
function SearchBar() {
  const { searchQuery, setSearchQuery, filteredTasks, visibleTasks } =
    useTasks();

  return (
    <div className="search-section">
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">
          &#128269;
        </span>
        <input
          type="text"
          className="search-input"
          placeholder="Поиск задач по названию..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Поиск задач по названию"
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => setSearchQuery('')}
            aria-label="Очистить поиск"
          >
            ✕
          </button>
        )}
      </div>
      {searchQuery.trim() !== '' && (
        <span className="search-hint">
          Найдено: {filteredTasks.length} из {visibleTasks.length}
        </span>
      )}
    </div>
  );
}

export default SearchBar;
