import { useState } from 'react'
import product from './Data/Products';
import Navbar from './components/Navbar';
import Cards from './components/Cards'
import Copyright from './components/Footer'
function App() {
  
  return (
    <>
    <Navbar/>
    <Cards/>
    <Copyright/>
    </>
  )

}
export default App
