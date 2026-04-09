import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import { Signup } from './components/Signup'
import Error from './components/Error'
import Modals from './components/Modals'
import { createContext, useState } from 'react'
import { VehicleRegistration } from './components/VehicleRegistration'
import RideBooking from './components/RideBooking'
import Dashboard from './components/Dashboard'
import { AvailableRides } from './components/AvailableRides'
import MyRides from './components/MyRides'
import Logout from './components/Logout'
import Profile from './components/Profile'
import { Toast,ToastContainer } from 'react-bootstrap'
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
          <Route path='/myrides' element={<MyRides/>}/>
          <Route path='/logout' element={
            // <Modals>
            <Logout/>
            // </Modals>
            }/>
          <Route path='/profile' element={<Profile/>}/>
          <Route path='*' element={<Error />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
