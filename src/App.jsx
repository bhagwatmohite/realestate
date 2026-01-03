// import './App.css'
import Cursor from './components/Cursor'
import Customers from './components/Customers'
import Footer from './components/Footer'
import Information from './components/Information'
import Navbar from './components/Navbar'
import PropertyList from './components/PropertyList'
import Services from './components/Services'
import Team from './components/Team'

function App() {

  return (
    <>
      <Navbar></Navbar>
      <Cursor></Cursor>
      <PropertyList></PropertyList>
      <Services>
      </Services>
      <Customers></Customers>
      <Information></Information>
      <Team></Team>
      <Footer></Footer>
      {/* <Home></Home> */}
    </>
  )
}

export default App
