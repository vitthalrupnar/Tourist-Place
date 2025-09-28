import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import TouristPlace from './Pages/TouristPlace'
import Beaches from './Pages/Beaches'
import HillStations from './Pages/HillStations'
import Temples from './Pages/Temples'
import Gallery from './Pages/Gallery'
import About from './Pages/About'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'
import AdminRegistration from './Admin/AdminRegistration'
import AdminLogin from './Admin/AdminLogin'
import AdminDashboard from './Admin/AdminDashboard'
import AddNewPlace from './Admin/AddNewPlace'
import AdminEdit from './Admin/AdminEdit'
import AdminRead from './Admin/AdminRead'
import BeacheDetails from './Pages/BeacheDetails'
import PlaceDetails from './Pages/PlaceDetails'
import FAQ from './Pages/FAQ'
import Support from './Pages/Support'
import TermsAndConditions from './Pages/TermsAndConditions '

function App() {

  return (
    <>
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/touristplace' element={<TouristPlace />}/>
          <Route path='/beaches' element={<Beaches />}/>
          <Route path='/hillstations' element={<HillStations />}/>
          <Route path='/temples' element={<Temples />}/>
          <Route path='/gallery' element={<Gallery />}/>
          <Route path='/about' element={<About />}/>
          <Route path='/*' element={<Error />}/>

          <Route path="/adminRegistration" element={<AdminRegistration />}/>
          <Route path='/adminLogin' element={<AdminLogin />}/>
          <Route  path='/adminDashboard' element={<AdminDashboard />}/>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/add-new" element={<AddNewPlace />} />
          <Route path="/edit/:id" element={<AdminEdit />} />
          <Route path="/read/:id" element={<AdminRead />} />

          <Route path='/beacheDetails/:id' element={<BeacheDetails />} />
          <Route path="/placeDetails/:id" element={<PlaceDetails />} />

          <Route path="/tourist-places" element={<TouristPlace />} />

          <Route path="/faq" element={<FAQ />} />
          <Route path="/support" element={<Support />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
