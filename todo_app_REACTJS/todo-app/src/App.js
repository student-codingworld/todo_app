import React, { useState, useEffect } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Filter from './components/Filter';
import TaskCounter from './components/TaskCounter';
import ThemeToggle from './components/ThemeToggle';
import './styles/App.css';
import './styles/Footer.css';

function App() {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [filter, setFilter] = useState('all');
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos([...todos, newTodo]);
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'completed') {
      return todo.completed;
    } else if (filter === 'pending') {
      return !todo.completed;
    } else {
      return true;
    }
  });

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="App">
      <header>
        <h1>To-Do App</h1>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </header>
      <main>
        <TodoForm addTodo={addTodo} />
        <Filter filter={filter} setFilter={setFilter} />
        <TaskCounter todos={todos} />
        <TodoList
          todos={filteredTodos}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
        {todos.length === 0 && (
          <p className="empty-message">"The secret of getting ahead is getting started." - Mark Twain</p>
        )}
      </main>
      <footer>
        <p>Powered by <a href="https://techtitansadv.rf.gd" target="_blank" rel="noopener noreferrer">Techtitans Team</a></p>
      </footer>
    </div>
  );
}

export default App;