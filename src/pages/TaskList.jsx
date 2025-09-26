import { useState } from 'react'
import TaskCard from './TaskCard';
import Container from '../shared/container';
import Completed from '../components/Completed';

const TaskList = () => {

  
  const [tasks, setTasks] = useState([
    { id: 1, title: " assignment", deadline: "2025-09-30", priority: "High" },
    { id: 2, title: "Read Tailwind docs", deadline: "2025-09-25", priority: "Medium" },
    { id: 3, title: "Go for a walk", deadline: "2025-09-24", priority: "Low" },
   
  ]);

  const handleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: true } : task
    ));
  };

  // Delete a task
  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <Container>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4  ">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onComplete={handleComplete}
            onDelete={handleDelete}
          />
        ))}
        
      </div>

      <Completed tasks={tasks.filter(taks =>taks.completed)}
       onComplete={handleComplete}
      onDelete={handleDelete}
       />
    </Container>
  );
};

export default TaskList;