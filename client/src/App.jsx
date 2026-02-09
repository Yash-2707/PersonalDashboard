import React ,{ useState } from 'react'
import './App.css'
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Signin from './Pages/Signin'
function App() {

  return (
    <Router>
      <Routes>
        <Route path = '/' element = {<Login />}/>
        <Route path = '/signin' element = {<Signin />}/>
        <Route path = '/dashboard' element = {<Dashboard />} />
      </Routes>
    </Router>
  )
}

export default App
