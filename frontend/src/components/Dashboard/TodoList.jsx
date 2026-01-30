import { useState, useEffect } from 'react';
import api from '../../services/api';

function TodoList({ board }) {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    if (board) {
      fetchTodos();
    }
  }, [board]);

  const fetchTodos = async () => {
    try {
      const response = await api.get(`/todos/board/${board._id}`);
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  const handleCreateTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const response = await api.post('/todos', {
        title: newTodo,
        boardId: board._id
      });
      setTodos([...todos, response.data]);
      setNewTodo('');
    } catch (error) {
      console.error('Error creating todo:', error);
    }
  };

  const handleToggleTodo = async (id, completed) => {
    try {
      const response = await api.put(`/todos/${id}`, { completed: !completed });
      setTodos(todos.map(t => t._id === id ? response.data : t));
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter(t => t._id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  if (!board) {
    return <div className="todo-list"><p>Select a board to view todos</p></div>;
  }

  return (
    <div className="todo-list">
      <h2>{board.name} - Todos</h2>
      
      <form onSubmit={handleCreateTodo} className="todo-form">
        <input
          type="text"
          placeholder="New todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button type="submit">Add Todo</button>
      </form>

      <div className="todos">
        {todos.map(todo => (
          <div key={todo._id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleTodo(todo._id, todo.completed)}
            />
            <span className={todo.completed ? 'completed' : ''}>{todo.title}</span>
            <button onClick={() => handleDeleteTodo(todo._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;