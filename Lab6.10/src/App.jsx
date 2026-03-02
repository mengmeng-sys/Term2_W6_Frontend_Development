import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(()=>{
    const saved = localStorage.getItem('my_storage_key')
    return saved ? JSON.parse(saved) : []
  });

  useEffect(()=>{
    localStorage.setItem('my_storage_key', JSON.stringify(data))
  }, [data])

  const handleAdd = () => {
    const newItem = { id: Date.now(), text: "New Item" }
    setData([...data, newItem])
  }

  const handleDelete = (id) => {
    setData(data.filter(item => item.id !== id))
  }

  return(
    <>
      <h1>My List</h1>
      <button onClick={handleAdd}>Add Item</button>
      <ul>
        {data.map(item=>(
          <li key={item.id}>
            {item.text}
            <button onClick={()=>handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App