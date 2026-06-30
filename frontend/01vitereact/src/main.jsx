import React from 'react'
import ReactDOM from 'react-dom/client'
import {jsx as _jsx} from 'react/jsx-runtime'
import App from './App.jsx'

function MyApp(){
  return(
    <div>
      <h1>broo wtf</h1>
    </div>

  )
}
// const ReactElement = {
//     type:'a',
//     props:{
//     href:'https://google.com',
//     target:'_blank'
// },
// childen:'click me to visit google'}

const anotherElement=(
  <a href="https://google.com">google</a>
)

const ReactElement= React.createElement(
      'a',
      {href:'https://google.com',target:'_blank'},
      'visit google'
)


ReactDOM.createRoot(document.getElementById('root')).render(
  ReactElement
)
// so in the backend kya hota hai ki har react ek bundler use krta hai jo ki behind the scene syntax ko sudharta hai convert krta hai html mai likhi file ko js object mai convert krne ka html wale text ki parsing hoti hai
//or agar mai ek js ke object ko directly yahan pass krdu tab 
//conversion tree mai hota hai