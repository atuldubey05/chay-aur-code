import { useState } from "react"


function App() {
  // const [count, setCount] = useState(0)
  const [color , setColor] = useState("olive")

  const toggleColor = (newColor) => {
    setColor((prevColor) =>
      prevColor === newColor ? "olive" : newColor
    );
  };

  return (
    <div className='w-full h-screen duration-200' style={{backgroundColor:color}}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button
          // onClick={setColor("")} 
          //aise nhi kr skte hai kyuki aise me setColor yahi pe call ho jayega aur onClick me setColor ki value pass hogi , jisse error aa jayega
          // onClick={()=>setColor("red")} , ham toggle behaivor add kr rhe hai isliye neeche wale function ko use kr rhe hai
          onClick={() => toggleColor("red")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"red"}}
          >Red</button>
          <button
          // onClick={()=>setColor("green")}
          onClick={() => toggleColor("green")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"Green"}}
          >Green</button>
          <button
          // onClick={()=>setColor("blue")}
          onClick={() => toggleColor("blue")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"Blue"}}
          >Blue</button>
          <button
          // onClick={()=>setColor("black")}
          onClick={() => toggleColor("black")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"black"}}
          >Black</button>
          <button
          // onClick={()=>setColor("gray")}
          onClick={() => toggleColor("gray")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"Gray"}}
          >Gray</button>
          <button
          // onClick={()=>setColor("yellow")}
          onClick={() => toggleColor("yellow")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"Yellow"}}
          >Yellow</button>
          <button
          // onClick={()=>setColor("pink")}
          onClick={() => toggleColor("pink")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"Pink"}}
          >Pink</button>
          <button
          // onClick={()=>setColor("purple")}
          onClick={() => toggleColor("purple")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"Purple"}}
          >Purple</button>
        </div>
      </div>
    </div>
  )
}

export default App



//  Background Color Changer with Toggle Behavior
//  - Create a React application that allows users to change the background color of the page by clicking on different color buttons.
//  - Implement a toggle behavior: if the user clicks on a color button that is already active, it should revert the background to the default color (e.g., "olive").
//  - Use React's useState hook to manage the current background color state.
//  - Style the buttons and layout using Tailwind CSS for a visually appealing interface.
// - Ensure that the application is responsive and works well on different screen sizes.