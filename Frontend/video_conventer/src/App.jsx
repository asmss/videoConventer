import React,{useState,useContext} from 'react'
import Headers from "./components/header"
import "./styles/App.css"
import Card from './components/card'
import Footer from './components/footer'
function App() {
  return (
   <div className='container'>
     <Headers/>
      <Card/>
      <Footer/>
   </div>

  )
}

export default App