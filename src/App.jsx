import React from 'react'
import ApplicationForm from './component/ApplicationForm'
import { Route, Routes } from 'react-router-dom'
import DevzoneCareers from './component/CareerPage'

const App = () => {
  return (

      <Routes>
        <Route path='/form' element={<ApplicationForm/>}/>
        <Route path='/Careerpage' element={<DevzoneCareers/>}/>
      </Routes>
      
  )
}

export default App