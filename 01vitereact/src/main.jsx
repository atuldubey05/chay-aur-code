import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

function MyApp(){
  return(
    <div>
      <h1>Custom App!!!!</h1>
    </div>
  )
}

 /* aap ka khna hai ki MyApp ke ander jo bhi hai endoff the day vo aise he tree like structure me convert hota hai to ham reactElement ko directlly he treelike structure yahi pe rakh de to 
*/
// aise to nhi chal rha hai , hamne dekha tha ki function ka name capital se start hona chahiye to ham vo kar ke bhi dekhh lete hai function ReactElement()

// ye custon react hai or iske liye maine custom render ka code bhi likha tha or yha pe to maine customrender ka code nhi hai yaha pr to react ne render ka code likha hai kyuki ye ak method hai to iska aak tarika hai ki kya type ka parameter except kr raha hai hamse . isliye ye yaha pe nhi chal rha hai or voha pe chal rha tha kyuki voha pe iska ak khud ka render banaya tha maine 
   
/*const ReactElement = {       
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank',
    },
    children: 'click me to visit google',
} */


    // agr mujhe apne se react bananna hai to usk aak react me syntax hota hai jisse React.createElement se banana pdta hai usme phle type , fir objects fir last me text agg krte hai or uske baad variables add kiye jate haii or sabke baad (,) jarur lagana hai nahi to error dedega . last me bs chod kr .



const anotherElement = (
  <a href="https://google.com" target='_blank'>Visit google</a>
)

const anotherUser = "   chai aur react"

// react ka ye syntax hai !! 

const reactElement = React.createElement(
  'a',
  {href: 'https://google.com',target: '_blank' },
  'click me to visit google',
  anotherUser
)

createRoot(document.getElementById('root')).render(
  
    //<App />
    // <MyApp />
    // MyApp()
    //<ReactElement />
    //ReactElement() // object aise todhi use kiya jata hai , object ko parenthesis ke bina use kiya jata hai
    
    //ReactElement   
    // aise krte hai use 

    // anotherElement
     reactElement
  
)
