import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
const SmartImage = ({ src }) => {
  // Task: If src is null/empty, show a gray placeholder div with "No Image".
  // If src exists, render the <img> with Tailwind 'object-cover'.
  if(src!=null){
    return <div className="w-full h-40">
      <img src={src} alt="pic" className='w-full h-full object-cover' />
    </div>;
  }else{
    return <div className='w-full h-40 bg-gray-400 flex justify-center items-center'>
       <p>No img existed</p>
    </div>

  }
  
};

function App() {
  const [src, setSrc] = useState(reactLogo)

  return (
    <>
     <SmartImage src={src}/>
    </>
  )
}

export default App
