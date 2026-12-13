import TaskList from '../components/TaskList';
import { useTasks } from '../context/TaskContext';

/**
 * Страница скрытых задач с возможностью возврата в общий список.
 */
function HiddenPage() {
  const { hiddenTasks } = useTasks();

  return (
    <section>
      <div className="page-section-header">
        <h2>Скрытые задачи</h2>
        <span className="section-count">Задач: {hiddenTasks.length}</span>
      </div>

      <TaskList
        tasks={hiddenTasks}
        emptyMessage="Скрытых задач пока нет. Нажмите «Скрыть» у любой задачи на главной странице."
      />
    </section>
  );
}

export default HiddenPage;
