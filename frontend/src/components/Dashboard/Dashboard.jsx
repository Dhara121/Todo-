import { useState } from 'react';
import Navbar from '../common/Navbar';
import BoardList from './BoardList';
import TodoList from './TodoList';

function Dashboard() {
  const [selectedBoard, setSelectedBoard] = useState(null);

  return (
    <div>
      <Navbar />
      <div className="dashboard">
        <BoardList onSelectBoard={setSelectedBoard} selectedBoard={selectedBoard} />
        <TodoList board={selectedBoard} />
      </div>
    </div>
  );
}

export default Dashboard;