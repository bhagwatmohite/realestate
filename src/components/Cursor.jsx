
// const Cursor = () => {
//   return (
//     <>
//       <div className="hero">
//         <div className="hero-slide">
//           <div
//             className="img overlay"
//             style={{ backgroundImage: "url('ui/images/hero_bg_3.jpg')" }}
//           ></div>
//           <div
//             className="img overlay"
//             style={{ backgroundImage: "url('ui/images/hero_bg_2.jpg')" }}
//           ></div>
//           <div
//             className="img overlay"
//             style={{ backgroundImage: "url('ui/images/hero_bg_1.jpg')" }}

//           ></div>
//         </div>

//         <div className="container">
//           <div className="row justify-content-center align-items-center">
//             <div className="col-lg-9 text-center">
//               <h1 className="heading" data-aos="fade-up">
//                 Easiest way to find your dream home
//               </h1>
//               <form
//                 action="#"
//                 className="narrow-w form-search d-flex align-items-stretch mb-3"
//                 data-aos="fade-up"
//                 data-aos-delay="200"
//               >
//                 <input
//                   type="text"
//                   className="form-control px-4"
//                   placeholder="Your ZIP code or City. e.g. New York"
//                 />
//                 <button type="submit" className="btn btn-primary">Search</button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default Cursor


import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";

const Cursor = () => {
  const images = [
    "ui/images/hero_bg_3.jpg",
    "ui/images/hero_bg_2.jpg",
    "ui/images/hero_bg_1.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Initialize AOS only once
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);

  // Update background image every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero" style={{ height: "100vh", position: "relative" }}>
      {/* Background Slideshow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${images[currentIndex]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "background-image 1s ease-in-out",
          zIndex: 0,
        }}
      ></div>

      {/* Overlay */}
      <div
        className="overlay"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 1,
        }}
      ></div>

      {/* Constant Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          padding: "0 15px",
        }}
      >
        <h1 className="heading text-white" data-aos="fade-up">
          Find Your Dream Home with us
        </h1>
        <div
          className="text-white fs-4 fw-semibold"
          data-aos="fade-up"
        >
          <a
            href="tel:+919370007001"
            className="text-white d-block mb-2"
            style={{ textDecoration: "none" }}
          >
            📞 +91 9370007001
          </a>

          <a
            href="tel:+917447804640"
            className="text-white d-block mb-2"
            style={{ textDecoration: "none" }}
          >
            📞 +91 7447804640
          </a>

          <a
            href="tel:+917057857829"
            className="text-white d-block"
            style={{ textDecoration: "none" }}
          >
            📞 +91 7057857829
          </a>
        </div>


        <h1 className="heading text-white" data-aos="fade-up">
          Easiest way to find your dream home
        </h1>

        <form
          action="#"
          className="narrow-w form-search d-flex align-items-stretch mt-4"
          style={{ maxWidth: "600px", width: "100%" }}
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <input
            type="text"
            className="form-control px-4"
            placeholder="Your ZIP code or City."
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>
    </div>
  );
};

export default Cursor;
