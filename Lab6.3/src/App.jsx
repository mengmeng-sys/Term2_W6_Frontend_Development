import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [items, setItems] = useState([]); // Toggle between [] and ["Task"] to test

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold">Inbox</h1>
      {
      /* Task: If items.length is 0, show "No messages found". Else, map items. */
      items.length>0?items.map((val,key)=><li key={key}>{val}</li>):alert('No messages found')
      }
    </div>
  );
}


export default App
