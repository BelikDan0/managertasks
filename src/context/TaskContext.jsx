import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'task-manager-tasks';

const INITIAL_TASKS = [
  {
    id: 1,
    text: 'Подготовить отчёт по проекту',
    priority: 'high',
    completed: false,
    isFavorite: true,
    isHidden: false,
  },
  {
    id: 2,
    text: 'Повторить материал по React',
    priority: 'medium',
    completed: false,
    isFavorite: false,
    isHidden: false,
  },
  {
    id: 3,
    text: 'Навести порядок на рабочем столе',
    priority: 'low',
    completed: true,
    isFavorite: false,
    isHidden: false,
  },
];

function normalizeTasks(rawTasks) {
  if (!Array.isArray(rawTasks)) return INITIAL_TASKS;
  return rawTasks.map((task) => ({
    ...task,
    isFavorite: Boolean(task.isFavorite),
    isHidden: Boolean(task.isHidden),
  }));
}

const TaskContext = createContext(null);

/**
 * Провайдер состояния задач, поиска, избранного и скрытых задач.
 */
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return normalizeTasks(JSON.parse(saved));
      }
    } catch {
      // Если localStorage недоступен или повреждён, используем начальный список
    }
    return INITIAL_TASKS;
  });

  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Игнорируем ошибки записи в localStorage
    }
  }, [tasks]);

  const addTask = (text, priority) => {
    const newTask = {
      id: Date.now(),
      text,
      priority,
      completed: false,
      isFavorite: false,
      isHidden: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: newText } : task))
    );
  };

  const toggleFavorite = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isFavorite: !task.isFavorite } : task
      )
    );
  };

  const hideTask = (id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, isHidden: true } : task))
    );
  };

  const unhideTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isHidden: false } : task
      )
    );
  };

  const visibleTasks = tasks.filter((task) => !task.isHidden);
  const favoriteTasks = visibleTasks.filter((task) => task.isFavorite);
  const hiddenTasks = tasks.filter((task) => task.isHidden);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTasks = visibleTasks.filter((task) => {
    const matchesStatus =
      filter === 'all' ||
      (filter === 'active' && !task.completed) ||
      (filter === 'completed' && task.completed);

    const matchesSearch =
      normalizedQuery === '' ||
      task.text.toLowerCase().includes(normalizedQuery);

    return matchesStatus && matchesSearch;
  });

  const completedCount = visibleTasks.filter((task) => task.completed).length;

  return (
    <TaskContext.Provider
      value={{
        tasks,
        visibleTasks,
        favoriteTasks,
        hiddenTasks,
        filteredTasks,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,
        completedCount,
        addTask,
        toggleTask,
        deleteTask,
        editTask,
        toggleFavorite,
        hideTask,
        unhideTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

/**
 * Хук для доступа к контексту задач.
 */
export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks должен использоваться внутри TaskProvider');
  }
  return context;
}
