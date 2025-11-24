import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import Admin from './components/Admin'
import Layoutroutes from './Routes/Layoutroutes'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <Login></Login>
     <Admin></Admin> */}
     <Layoutroutes></Layoutroutes>

    </>
  )
}

export default App
