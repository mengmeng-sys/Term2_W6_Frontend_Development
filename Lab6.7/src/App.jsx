import { useState } from 'react'
import './App.css'

const TaskItem = ({ data, onToggle }) => {
  return (
    <div className="flex items-center gap-2">
      <input type="checkbox" checked={data.isCompleted} onChange={() => onToggle(data.id)} />
      <span className={data.isCompleted ? "line-through text-gray-400" : ""}>{data.text}</span>
    </div>
  );
};

function App() {
  const [tasks, setTasks] = useState(()=>{
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Buy milk", isCompleted: false },
      { id: 2, text: "Read book", isCompleted: false },
      { id: 3, text: "Go to gym", isCompleted: false },
    ]
  });

  const handleToggle = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    )
    setTasks(updatedTasks)
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
  }

  return(
    <>
      <h1>Task List</h1>
      {tasks.map(task=>(
        <TaskItem key={task.id} data={task} onToggle={handleToggle}/>
      ))}
    </>
  )
}

export default App