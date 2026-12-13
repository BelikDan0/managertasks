import { useState } from 'react';
import { PRIORITY_OPTIONS } from '../constants/priorities';
import { useTasks } from '../context/TaskContext';

/**
 * Форма добавления новой задачи с выбором приоритета.
 */
function TaskForm() {
  const { addTask } = useTasks();
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) return;

    addTask(trimmedText, priority);
    setText('');
    setPriority('medium');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Введите новую задачу..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Текст новой задачи"
      />
      <select
        className="priority-select"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        aria-label="Приоритет задачи"
      >
        {PRIORITY_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button type="submit" className="btn btn-primary">
        Добавить
      </button>
    </form>
  );
}

export default TaskForm;
