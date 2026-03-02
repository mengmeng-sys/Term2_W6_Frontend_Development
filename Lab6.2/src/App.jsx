import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
const checking = (type) => {
  if (type.toLowerCase() === "error") {
    return "bg-red-600";
  } else if (type.toLowerCase() === "success") {
    return "bg-green-600 ";
  } else if (type.toLowerCase() === "warning") {
    return "bg-yellow-600";
  } else {
    return "bg-gray-800";
  }
};

const AlertBox = ({ type, message }) => {
  const colorValue = checking(type); // Just a variable, no useState needed

  return <div className={`p-4 rounded-lg ${colorValue} text-white`}>{message}</div>;
};


function App() {
  const [type, setType] = useState("")
  const [message,setMessage]=useState("")
  const handleType =(e)=>{
  setType(e.target.value)
  }
  const handleMessage=(e)=>{
  setMessage(e.target.value)
  }
  return (
    <>  
       <div className='flex flex-col gap-1.5'>
          <input type="text" placeholder='Enter the type(Error,Warning,Success)' value={type} onChange={handleType} /> <br />
          <input type="text" placeholder='Any message' value={message} onChange={handleMessage} />
          <AlertBox type={type} message={message} />
       </div>


      
    </>
  )
}

export default App
