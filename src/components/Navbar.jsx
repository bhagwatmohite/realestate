
const Navbar = () => {
  return (
    <>
      <nav className="site-nav">
        <div className="container">
          <div className="menu-bg-wrap">
            <div className="site-navigation">
              <a href="index.html" className="logo m-0 float-start">Property</a>

              <ul
                className="js-clone-nav d-none d-lg-inline-block text-start site-menu float-end"
              >
                <li className="active"><a href="index.html">Home</a></li>
                <li className="has-children">
                  <a href="properties.html">Properties</a>
                  <ul className="dropdown">
                    <li><a href="#">Buy Property</a></li>
                    <li><a href="#">Sell Property</a></li>
                    <li className="has-children">
                      <a href="#">Dropdown</a>
                      <ul className="dropdown">
                        <li><a href="#">Sub Menu One</a></li>
                        <li><a href="#">Sub Menu Two</a></li>
                        <li><a href="#">Sub Menu Three</a></li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li><a href="services.html">Services</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>

              <a
                href="#"
                className="burger light me-auto float-end mt-1 site-menu-toggle js-menu-toggle d-inline-block d-lg-none"
                data-toggle="collapse"
                data-target="#main-navbar"
              >
                <span></span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar


// const Navbar = () => {
//   return (
//     <nav className="site-nav">
//       <div className="container">
//         <div className="menu-bg-wrap">
//           <div className="site-navigation">
//             {/* Logo */}
//             <a href="index.html" className="logo m-0 float-start">
//               Property
//             </a>

//             {/* Main Menu */}
//             <ul className="js-clone-nav d-none d-lg-inline-block text-start site-menu float-end">
//               <li className="active">
//                 <a href="index.html">Home</a>
//               </li>
//               <li className="has-children">
//                 <a href="properties.html">Properties</a>
//                 <ul className="dropdown">
//                   <li>
//                     <a href="#">Buy Property</a>
//                   </li>
//                   <li>
//                     <a href="#">Sell Property</a>
//                   </li>
//                   <li className="has-children">
//                     <a href="#">Dropdown</a>
//                     <ul className="dropdown">
//                       <li>
//                         <a href="#">Sub Menu One</a>
//                       </li>
//                       <li>
//                         <a href="#">Sub Menu Two</a>
//                       </li>
//                       <li>
//                         <a href="#">Sub Menu Three</a>
//                       </li>
//                     </ul>
//                   </li>
//                 </ul>
//               </li>
//               <li>
//                 <a href="services.html">Services</a>
//               </li>
//               <li>
//                 <a href="about.html">About</a>
//               </li>
//               <li>
//                 <a href="contact.html">Contact Us</a>
//               </li>
//             </ul>

//             {/* Burger Menu for Mobile */}
//             <a
//               href="#"
//               className="burger light me-auto float-end mt-1 site-menu-toggle js-menu-toggle d-inline-block d-lg-none"
//               data-toggle="collapse"
//               data-target="#main-navbar"
//             >
//               <span />
//             </a>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import { useState } from "react";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const toggleMenu = (e) => {
//     e.preventDefault();
//     setMenuOpen((prev) => !prev);
//   };

//   return (
//     <nav className="site-nav">
//       <div className="container">
//         <div className="menu-bg-wrap">
//           <div className="site-navigation d-flex align-items-center justify-content-between">
//             {/* Logo */}
//             <a href="index.html" className="logo m-0">
//               Property
//             </a>

//             {/* Desktop Menu */}
//             <ul className="d-none d-lg-flex site-menu">
//               <li className="active"><a href="index.html">Home</a></li>
//               <li className="has-children">
//                 <a href="properties.html">Properties</a>
//                 <ul className="dropdown">
//                   <li><a href="#">Buy Property</a></li>
//                   <li><a href="#">Sell Property</a></li>
//                   <li className="has-children">
//                     <a href="#">Dropdown</a>
//                     <ul className="dropdown">
//                       <li><a href="#">Sub Menu One</a></li>
//                       <li><a href="#">Sub Menu Two</a></li>
//                       <li><a href="#">Sub Menu Three</a></li>
//                     </ul>
//                   </li>
//                 </ul>
//               </li>
//               <li><a href="services.html">Services</a></li>
//               <li><a href="about.html">About</a></li>
//               <li><a href="contact.html">Contact Us</a></li>
//             </ul>

//             {/* Burger Menu for Mobile */}
//             <a
//               href="#"
//               className="burger d-inline-block d-lg-none"
//               onClick={toggleMenu}
//             >
//               <span />
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Sidebar */}
//       <div
//         className="mobile-menu"
//         style={{
//           position: "fixed",
//           top: 0,
//           right: 0,
//           width: "250px",
//           height: "100vh",
//           backgroundColor: "#fff",
//           transform: menuOpen ? "translateX(0)" : "translateX(100%)",
//           transition: "transform 0.3s ease-in-out",
//           boxShadow: "-3px 0 10px rgba(0,0,0,0.2)",
//           zIndex: 9999,
//           padding: "2rem 1rem",
//         }}
//       >
//         <ul className="site-menu flex-column">
//           <li><a href="index.html">Home</a></li>
//           <li className="has-children">
//             <a href="properties.html">Properties</a>
//             <ul className="dropdown flex-column">
//               <li><a href="#">Buy Property</a></li>
//               <li><a href="#">Sell Property</a></li>
//               <li className="has-children">
//                 <a href="#">Dropdown</a>
//                 <ul className="dropdown flex-column">
//                   <li><a href="#">Sub Menu One</a></li>
//                   <li><a href="#">Sub Menu Two</a></li>
//                   <li><a href="#">Sub Menu Three</a></li>
//                 </ul>
//               </li>
//             </ul>
//           </li>
//           <li><a href="services.html">Services</a></li>
//           <li><a href="about.html">About</a></li>
//           <li><a href="contact.html">Contact Us</a></li>
//         </ul>

//         {/* Close Button */}
//         <button
//           onClick={toggleMenu}
//           style={{
//             position: "absolute",
//             top: "1rem",
//             right: "1rem",
//             background: "none",
//             border: "none",
//             fontSize: "1.5rem",
//             cursor: "pointer",
//           }}
//         >
//           &times;
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
