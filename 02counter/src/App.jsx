import { useState } from 'react'
import './App.css'

function App() {
  let [counter, setCounter] = useState(10)
// setCounter is a function to update the counter value 
// counter is the current value of the state

// matlab ki setCounter vo value leta hai ki nayi value batao ki counter ke ander kya dalu . 

// Or setCounter ka name ham kuch bhi rakh sakte hai ye to bs ak reference counter hai iska name setCounter he rakhna jaruri nhi hai .

  //let counter = 15

  const addValue = () =>{
    //counter = counter + 1
    //setCounter(counter + 1)
    setCounter(counter <= 19 ? counter + 1 : counter)
    //console.log("clicked" , {counter});
  }
  
  const removeValue = () =>{
    //counter = counter - 1
    setCounter (counter > 0 ? counter - 1 : counter)
    //console.log("decreased" , {counter});
  }

  return (
    <>
      <h1>Chai aur React</h1>
      <h2>Counter value:{counter}</h2>
      <button 
      onClick={addValue}
      >Add Value {counter}</button>
      <br />
      <button
      onClick={removeValue}
      >Decrease Value {counter}</button>
      <p>footer: {counter}</p>

    </>
  )

  // yaha pe function kaam to kar raha hai lekin react ko pata nahi chal raha ki state change hui hai isliye UI update nahi ho raha , react ko state ke through hi pata chalta hai ki UI ko kab update karna hai , isliye hume state ka use karna chahiye 

  // react me state ko manage karne ke liye hooks ka use karte hai , // useState ek hook hai jo function component me state ko manage karne ke liye use hota hai , // useState ek function hai jo ek array return karta hai jisme do value hoti hai , pehli value state ki current value hoti hai aur dusri value ek function hota hai jo state ko update karne ke liye use hota hai , // useState ko import karna padta hai react se 

  // useState ko call karte waqt usme initial state value pass karte hai 

  // jab bhi state ko update karte hai to react ko pata chal jata hai ki state change hui hai aur UI ko re-render kar deta hai 
  // isliye hume state ka use karna chahiye
}

export default App
