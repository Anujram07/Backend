import React from 'react'
import SignUp from './SignUp'
import Login from './login'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
   

      <Routes>
        <Route   path='/' element={<SignUp/>}/>
        <Route   path='/login' element={<Login/>}/>

      </Routes>
    </div>
  )
}

export default App 