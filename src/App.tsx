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
import { Toast, ToastContainer } from 'react-bootstrap'
import type { ILoginContext } from './types/CarPool'
export const LoginContext = createContext<ILoginContext | null>(null);
import { CarpoolRoutes } from './constants/carpoolurls'
import { GetData,SetData } from './constants/LocalStorage'
import Maps from './components/Maps'
import LeafletMap from './components/LeafletMap'


function App() {
  const [isLogin, setIsLogin] = useState<boolean>(false)
  const [user, setUser] = useState<string | undefined>(GetData("user")|| undefined);
  return (
    <LoginContext.Provider value={{ isLogin, setIsLogin, user, setUser }}>
      <div>
        <BrowserRouter>
          <Routes>
            <Route path={CarpoolRoutes.home} element={<Home />} />
            <Route path='/login' element={
              <Modals>
                <Login />
              </Modals>
            } />
            <Route path={CarpoolRoutes.signup} element={
              <Modals>
                <Signup />
              </Modals>} />
            <Route path={CarpoolRoutes.vehicleRegister} element={
              <Modals>
                <VehicleRegistration />
              </Modals>
            }
            />
            <Route path={CarpoolRoutes.ride} element={
              <Modals>
                <RideBooking />
              </Modals>
            } />
            <Route path={CarpoolRoutes.dashboard} element={<Dashboard />} />
            <Route path={CarpoolRoutes.rideDetails} element={<AvailableRides />} />
            <Route path={CarpoolRoutes.myrides} element={<MyRides />} />
            <Route path={CarpoolRoutes.logout} element={<Logout />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/maps' element={<Maps/>}/>
            <Route path='/leafletmap' element={<LeafletMap/>}/>
            <Route path='*' element={<Error />} />
          </Routes>
        </BrowserRouter>
      </div>
      <ToastContainer />
    </LoginContext.Provider>
  )
}

export default App
