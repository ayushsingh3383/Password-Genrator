import { useEffect, useState,useCallback,useRef } from 'react'
import './App.css'


function App() {
  const [length,setlength]=useState(8)
  const [numberallowed,setnumberallowed]=useState(false)
  const [charallowed,setcharallowed]=useState(false)
  const [password,setpassword]=useState("")

  const generatepassword=useCallback(()=>{
    let pass=""
    let str="QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm"
    if(numberallowed){str+="123456789"}
    if(charallowed){str+="!@#$%^&*(_-<?"}
    for(let i=0;i<length;i++){
      const index=Math.floor(Math.random()*(str.length)+1)
      pass+=str.charAt(index)
    }
    setpassword(pass)
  },[length,numberallowed,charallowed])   //the dependencies here are those which do not change frequently
  
  useEffect(()=>{generatepassword()},[length,numberallowed,charallowed])
  
  const copypasswordtoclipboard=()=>{
    window.navigator.clipboard.writeText(password) //copies the text in the input field
    passref.current.select()  //select highlights the text inside the input field
    }
  const passref=useRef(null)  
  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
      <h1 className='text-3xl font-bold mb-2 text-center'>password generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text"
        value={password}
        className='outline-none w-full py-1 px-3' placeholder='password' readOnly ref={passref}
        />
        <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'onClick={copypasswordtoclipboard}>copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range" min= {6} max={100} value={length} className='cursor-pointer' onInput={(e)=>{setlength(e.target.value)}} />
          <label htmlFor="length">Length:{length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" defaultChecked={numberallowed} onChange={()=>{setnumberallowed((prev)=> !prev)}} />
          <label htmlFor="Number">Numbers</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" defaultChecked={charallowed} onChange={()=>{setcharallowed((prev)=> !prev)}} />
          <label htmlFor="character">Characters</label>
        </div>
        
      </div>
    </div>
  )
}

export default App
