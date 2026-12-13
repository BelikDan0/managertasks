import TaskList from '../components/TaskList';
import { useTasks } from '../context/TaskContext';

/**
 * Страница избранных задач.
 */
function FavoritesPage() {
  const { favoriteTasks } = useTasks();

  return (
    <section>
      <div className="page-section-header">
        <h2>Избранное</h2>
        <span className="section-count">Задач: {favoriteTasks.length}</span>
      </div>

      <TaskList
        tasks={favoriteTasks}
        emptyMessage="В избранном пока нет задач. Нажмите на звёздочку «☆» рядом с нужной задачей."
      />
    </section>
  );
}

export default FavoritesPage;
