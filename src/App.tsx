import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Login from './Components/Login'
import { Signup } from './Components/Signup'
import Error from './Components/Error'
import Modals from './Components/Modals'
import { createContext, useState } from 'react'
import { VehicleRegistration } from './Components/VehicleRegistration'
import RideBooking from './Components/RideBooking'
import Dashboard from './Components/Dashboard'
import { AvailableRides } from './Components/AvailableRides'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={
            <Modals>
              <Login />
            </Modals>
          } />
          <Route path='/signup' element={
            <Modals>
              <Signup />
            </Modals>} />
          <Route path='/registervehicle' element={
            <Modals>
              <VehicleRegistration/>
            </Modals>
          }
            />
          <Route path='/ride' element={
            <Modals>
              <RideBooking/>
            </Modals>
          }/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/ridesdetails' element={<AvailableRides/>}/>
          <Route path='*' element={<Error />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
