import Cursor from "./Cursor";
import Customers from "./Customers";
import Information from "./Information";
import PropertyList from './PropertyList';
import Services from "./Services";
import Team from "./Team";
const Home = () => {
  return (
    <>
      <Cursor></Cursor>
      <PropertyList></PropertyList>
      <Services>
      </Services>
      <Customers></Customers>
      <Information></Information>
      <Team></Team>
    </>
  )
}

export default Home