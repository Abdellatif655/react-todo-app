import { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import Filters from './components/Filters';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  // Toggle task completion status
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Count remaining tasks
  const remainingTasks = tasks.filter(task => !task.completed).length;

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>📝 Ma Liste de Tâches</h1>
          <p className="subtitle">Organisez votre journée avec style</p>
        </header>

        <TaskForm addTask={addTask} />
        
        <Filters 
          currentFilter={filter} 
          setFilter={setFilter} 
        />
        
        <TaskList 
          tasks={tasks}
          filter={filter}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />

        <footer className="footer">
          <p>
            {remainingTasks} {remainingTasks === 1 ? 'tâche restante' : 'tâches restantes'}
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
