import { useCallback, useState, useEffect, useRef } from 'react'
import './App.css';
function App() {

 const[Password,setPassword]  = useState("");
 const[length,SetLength]  = useState(8);
 const[numallowed,setNumallowed] = useState(false);
 const[charallowed,setCharallowed] = useState(false);

 const passwordGenerator = useCallback(()=>{
   let pass = "";
   let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

   if(numallowed) str += "1234567890";
   if(charallowed) str += "!@#$%^&*()_+><:{}[]~";

   for(let i = 1;i<=length;i++){
    let temp = Math.floor(Math.random()*str.length);
    pass += str[temp];
   }
   setPassword(pass);
 },[length,numallowed,charallowed]);

 const passref = useRef(null);

 const copyPass = useCallback(()=>{
  passref.current?.select();
 window.navigator.clipboard.writeText(Password);
 },[Password])


useEffect(()=>{
  passwordGenerator();
},[numallowed,charallowed,length,passwordGenerator]);

  return (
    <>
    <div id='out'> 
      <div id='in'>
        <div id = 'inner'> 

         <div id='inputDiv'>

          <input type="text" value = {Password} placeholder = "Password" readOnly ref={passref}/>
          <button onClick={copyPass} id='buttonId' >Copy</button>
         </div>
        


         <div id='selectDiv'>
          <input type="range" min={6} max={100} value={length} onChange={(e) => {SetLength(e.target.value)}}/>
          <label > length:{length}</label>

          <input type="checkbox" defaultChecked = {numallowed} id="numberInput" onChange={()=>{
            setNumallowed((prev) => !prev);
          }}/>
          <label>number</label>

          <input type="checkbox" defaultChecked = {charallowed} id="CharcterInput" onChange={()=>{
            setCharallowed((prev) => !prev);
          }}/>
          <label>char</label>


         </div>
       

        
        </div>

      </div>
    </div>
    </>
  )
}

export default App
