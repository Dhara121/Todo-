import { useState, useEffect } from 'react';
import api from '../../services/api';

function BoardList({ onSelectBoard, selectedBoard }) {
  const [boards, setBoards] = useState([]);
  const [newBoard, setNewBoard] = useState('');

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      const response = await api.get('/boards');
      setBoards(response.data);
    } catch (error) {
      console.error('Error fetching boards:', error);
    }
  };

  const handleCreateBoard = async (e) => {
    e.preventDefault();
    if (!newBoard.trim()) return;

    try {
      const response = await api.post('/boards', { name: newBoard });
      setBoards([...boards, response.data]);
      setNewBoard('');
    } catch (error) {
      console.error('Error creating board:', error);
    }
  };

  const handleDeleteBoard = async (id) => {
    try {
      await api.delete(`/boards/${id}`);
      setBoards(boards.filter(b => b._id !== id));
      if (selectedBoard?._id === id) {
        onSelectBoard(null);
      }
    } catch (error) {
      console.error('Error deleting board:', error);
    }
  };

  return (
    <div className="board-list">
      <h2>Boards</h2>
      
      <form onSubmit={handleCreateBoard} className="board-form">
        <input
          type="text"
          placeholder="New board name"
          value={newBoard}
          onChange={(e) => setNewBoard(e.target.value)}
        />
        <button type="submit">Add Board</button>
      </form>

      <div className="boards">
        {boards.map(board => (
          <div 
            key={board._id} 
            className={`board-item ${selectedBoard?._id === board._id ? 'active' : ''}`}
          >
            <span onClick={() => onSelectBoard(board)}>{board.name}</span>
            <button onClick={() => handleDeleteBoard(board._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BoardList;