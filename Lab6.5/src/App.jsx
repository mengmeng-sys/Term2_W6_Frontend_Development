import React, { useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState(() => {
    // Task: Check localStorage for 'todo_data'.
    // Remember to use JSON.parse() safely!
    const data = localStorage.getItem("todo_data");
    try {
      const data = localStorage.getItem("todo_data");
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error parsing localStorage:", error);
      return [];
    }
  });
}

export default App;