// import { useState } from 'react'
import './App.css'
import Card from './components/Card'

function App() {
  // const [count, setCount] = useState(0)
  // let myObj = {
  //   username: "atul",
  //   age: 22  
  // }
  // let newArr = [1,2,3]
  return (
    <>
      <h1 className="bg-green-400 text-black p-4 rounded-xl mb-4">
        Tailwind test
      </h1>

      <Card username="atul" btnText="click me" />
      <Card username="rahul" btnText="visit me" />
      <Card username="aman"  />
    </>
  )
}

export default App
