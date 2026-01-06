
// const Navbar = () => {
//   return (
//     <>
//       <nav className="site-nav">
//         <div className="container">
//           <div className="menu-bg-wrap">
//             <div className="site-navigation">
//               <a href="index.html" className="logo m-0 float-start">Property</a>

//               <ul
//                 className="js-clone-nav d-none d-lg-inline-block text-start site-menu float-end"
//               >
//                 <li className="active"><a href="index.html">Home</a></li>
//                 <li className="has-children">
//                   <a href="properties.html">Properties</a>
//                   <ul className="dropdown">
//                     <li><a href="#">Buy Property</a></li>
//                     <li><a href="#">Sell Property</a></li>
//                     <li className="has-children">
//                       <a href="#">Dropdown</a>
//                       <ul className="dropdown">
//                         <li><a href="#">Sub Menu One</a></li>
//                         <li><a href="#">Sub Menu Two</a></li>
//                         <li><a href="#">Sub Menu Three</a></li>
//                       </ul>
//                     </li>
//                   </ul>
//                 </li>
//                 <li><a href="services.html">Services</a></li>
//                 <li><a href="about.html">About</a></li>
//                 <li><a href="contact.html">Contact Us</a></li>
//               </ul>

//               <a
//                 href="#"
//                 className="burger light me-auto float-end mt-1 site-menu-toggle js-menu-toggle d-inline-block d-lg-none"
//                 data-toggle="collapse"
//                 data-target="#main-navbar"
//               >
//                 <span></span>
//               </a>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </>
//   )
// }

// export default Navbar

import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="site-nav">
      <div className="container">
        <div className="menu-bg-wrap">
          <div className="site-navigation">

            <Link to="/" className="logo m-0 float-start">Property</Link>

            <ul className="js-clone-nav d-none d-lg-inline-block text-start site-menu float-end">
              <li><Link to="/">Home</Link></li>

              <li className="has-children">
                <Link to="/properties">Properties</Link>
                <ul className="dropdown">
                  <li><Link to="/buy">Buy Property</Link></li>
                  <li><Link to="/sell">Sell Property</Link></li>

                  <li className="has-children">
                    <a href="#" onClick={(e) => e.preventDefault()}>
                      Dropdown
                    </a>
                    <ul className="dropdown">
                      <li><Link to="/submenu-one">Sub Menu One</Link></li>
                      <li><Link to="/submenu-two">Sub Menu Two</Link></li>
                      <li><Link to="/submenu-three">Sub Menu Three</Link></li>
                    </ul>
                  </li>
                </ul>
              </li>

              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>

            <a
              href="#"
              className="burger light me-auto float-end mt-1 site-menu-toggle js-menu-toggle d-inline-block d-lg-none"
            >
              <span></span>
            </a>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
