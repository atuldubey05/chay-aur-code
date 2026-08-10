function App() {
  const username = "with vite !!"
  
  return (
   <h1> Chai or react {username} </h1>
  )
}

export default App

// agr normally {username} ki jgh username pass krte to usse vo string samjhta or username as a string he print kr deta. lekin jb {}iske ander pass krte hai to vo jsx ko samjhata hai or jsx me {} ke ander jo bhi expression hota hai vo usse evaluate krke uska result return krta hai. isliye yha pe vo username variable ko evaluate karke uska value return krta hai jo ki "with vite !!" hai .

// or isse evaluated expresion khte hai 

// agr ham direct string pass krte to vo as a string hi print kr deta tha . lekin jb ham {} ke ander pass krte hai to vo expression ko evaluate krke uska result return krta hai . isliye yha pe vo username variable ko evaluate karke uska value return krta hai jo ki "with vite !!" hai .

// to {} iske ander mai finaal outcome likhuga or mujhe jo bhi or kuch bhi krna hoga to usse mai normal username me kruga 


