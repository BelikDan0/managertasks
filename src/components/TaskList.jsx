import TaskItem from './TaskItem';

/**
 * Список переданных задач.
 */
function TaskList({ tasks, emptyMessage = 'Задач пока нет' }) {
  if (tasks.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default TaskList;
