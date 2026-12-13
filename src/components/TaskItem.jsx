import { useState } from 'react';
import { PRIORITIES } from '../constants/priorities';
import { useTasks } from '../context/TaskContext';

/**
 * Элемент списка задач с поддержкой приоритета, редактирования, избранного и скрытия.
 */
function TaskItem({ task }) {
  const {
    toggleTask,
    deleteTask,
    editTask,
    toggleFavorite,
    hideTask,
    unhideTask,
  } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const priorityInfo = PRIORITIES[task.priority] || PRIORITIES.medium;

  const handleStartEdit = () => {
    setEditText(task.text);
    setIsEditing(true);
  };

  const handleSave = () => {
    const trimmed = editText.trim();
    if (!trimmed) return;
    editTask(task.id, trimmed);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <li
      className={`task-item priority-${priorityInfo.value} ${
        task.completed ? 'is-completed' : ''
      }`}
    >
      <div className="task-main">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          aria-label={`Отметить задачу "${task.text}"`}
        />

        {isEditing ? (
          <input
            type="text"
            className="task-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="Редактировать текст задачи"
          />
        ) : (
          <span
            className="task-text"
            onDoubleClick={task.isHidden ? undefined : handleStartEdit}
          >
            {task.text}
          </span>
        )}
      </div>

      <div className="task-meta">
        <span className={`priority-badge priority-badge--${priorityInfo.value}`}>
          {priorityInfo.label}
        </span>

        <div className="task-actions">
          {task.isHidden ? (
            <>
              <button
                type="button"
                className="btn btn-restore"
                onClick={() => unhideTask(task.id)}
              >
                Вернуть в список
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => deleteTask(task.id)}
              >
                Удалить
              </button>
            </>
          ) : isEditing ? (
            <>
              <button
                type="button"
                className="btn btn-save"
                onClick={handleSave}
                disabled={!editText.trim()}
              >
                Сохранить
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
              >
                Отмена
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={`btn btn-favorite ${
                  task.isFavorite ? 'is-favorite' : ''
                }`}
                onClick={() => toggleFavorite(task.id)}
                title={
                  task.isFavorite
                    ? 'Убрать из избранного'
                    : 'Добавить в избранное'
                }
                aria-label={
                  task.isFavorite
                    ? `Убрать "${task.text}" из избранного`
                    : `Добавить "${task.text}" в избранное`
                }
              >
                {task.isFavorite ? '★' : '☆'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleStartEdit}
              >
                Редактировать
              </button>
              <button
                type="button"
                className="btn btn-hide"
                onClick={() => hideTask(task.id)}
                title="Скрыть задачу"
              >
                Скрыть
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => deleteTask(task.id)}
              >
                Удалить
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  );
}

export default TaskItem;
