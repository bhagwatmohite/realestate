// // import './App.css'
// import Cursor from './components/Cursor'
// import Customers from './components/Customers'
// import Footer from './components/Footer'
// import Information from './components/Information'
// import Navbar from './components/Navbar'
// import PropertyList from './components/PropertyList'
// import Services from './components/Services'
// import Team from './components/Team'

// function App() {

//   return (
//     <>
//       <Navbar></Navbar>
//       <Cursor></Cursor>
//       <PropertyList></PropertyList>
//       <Services>
//       </Services>
//       <Customers></Customers>
//       <Information></Information>
//       <Team></Team>
//       <Footer></Footer>
//     </>
//   )
// }

// export default App

import { Route, Routes } from 'react-router-dom'

import AboutUs from './components/AboutUs'
import ContactUs from './components/ContactUs'
import Customers from './components/Customers'
import Home from './components/Home'
import Information from './components/Information'
import PropertyPage from './components/PropertyPage'
import ServicePage from './components/ServicePage'
import Team from './components/Team'
import HomeLayoute from './Layoutes/HomeLayoute'

function App() {
  return (
    <>

      <Routes>
        <Route element={<HomeLayoute />} >
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/information" element={<Information />} />
          <Route path="/team" element={<Team />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/properties" element={<PropertyPage />} />



        </Route>
      </Routes>
    </>
  )
}

export default App
