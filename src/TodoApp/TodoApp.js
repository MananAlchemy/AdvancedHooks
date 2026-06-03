import React, {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import {
  FILTERS,
  filterTodos,
  initialState,
  todoReducer,
} from "./todoReducer";
import "./TodoApp.css";

const STORAGE_KEY = "advanced-hooks-todos";

function loadStoredTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const commitEdit = () => {
    const trimmed = editText.trim();
    if (trimmed) {
      onEdit(todo.id, trimmed);
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Mark "${todo.text}" as ${todo.completed ? "incomplete" : "complete"}`}
        />
        <span className="checkmark" />
      </label>

      {isEditing ? (
        <input
          ref={inputRef}
          className="todo-edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitEdit();
            if (e.key === "Escape") cancelEdit();
          }}
        />
      ) : (
        <span
          className="todo-text"
          onDoubleClick={() => {
            setEditText(todo.text);
            setIsEditing(true);
          }}
        >
          {todo.text}
        </span>
      )}

      <button
        type="button"
        className="todo-delete"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.text}"`}
      >
        ×
      </button>
    </li>
  );
}

function TodoApp() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    dispatch({ type: "LOAD_TODOS", payload: loadStoredTodos() });
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos));
  }, [state.todos]);

  const visibleTodos = useMemo(
    () => filterTodos(state.todos, state.filter),
    [state.todos, state.filter]
  );

  const stats = useMemo(() => {
    const completed = state.todos.filter((t) => t.completed).length;
    return {
      total: state.todos.length,
      active: state.todos.length - completed,
      completed,
    };
  }, [state.todos]);

  const addTodo = useCallback(
    (text) => {
      if (!text.trim()) return;
      dispatch({ type: "ADD_TODO", payload: text });
      setInputValue("");
    },
    []
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(inputValue);
  };

  const filterButtons = [
    { key: FILTERS.ALL, label: "All" },
    { key: FILTERS.ACTIVE, label: "Active" },
    { key: FILTERS.COMPLETED, label: "Done" },
  ];

  return (
    <div className="todo-app">
      <div className="todo-background" aria-hidden="true" />

      <main className="todo-card">
        <header className="todo-header">
          <div className="todo-logo">✓</div>
          <h1>Tasks</h1>
          <p className="todo-subtitle">
            {stats.active === 0 && stats.total > 0
              ? "All caught up!"
              : `${stats.active} item${stats.active === 1 ? "" : "s"} left`}
          </p>
        </header>

        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            aria-label="New todo"
          />
          <button
            type="submit"
            className="todo-add-btn"
            disabled={!inputValue.trim()}
            aria-label="Add todo"
          >
            Add
          </button>
        </form>

        {state.todos.length > 0 && (
          <div className="todo-filters" role="tablist" aria-label="Filter todos">
            {filterButtons.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={state.filter === key}
                className={`filter-btn ${state.filter === key ? "active" : ""}`}
                onClick={() => dispatch({ type: "SET_FILTER", payload: key })}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <ul className="todo-list" aria-label="Todo list">
          {visibleTodos.length === 0 ? (
            <li className="todo-empty">
              {state.todos.length === 0
                ? "No tasks yet — add one above!"
                : "Nothing here for this filter."}
            </li>
          ) : (
            visibleTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={(id) => dispatch({ type: "TOGGLE_TODO", payload: id })}
                onDelete={(id) => dispatch({ type: "DELETE_TODO", payload: id })}
                onEdit={(id, text) =>
                  dispatch({ type: "EDIT_TODO", payload: { id, text } })
                }
              />
            ))
          )}
        </ul>

        {stats.completed > 0 && (
          <footer className="todo-footer">
            <button
              type="button"
              className="clear-completed"
              onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}
            >
              Clear {stats.completed} completed
            </button>
          </footer>
        )}
      </main>
    </div>
  );
}

export default TodoApp;
