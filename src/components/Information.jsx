import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Information = () => {
  // Initialize AOS
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <div className="section section-4 bg-light">
        <div className="container">
          {/* Heading */}
          <div className="row justify-content-center text-center mb-5">
            <div className="col-lg-5">
              <h2 className="font-weight-bold heading text-primary mb-4">
                Let's find home that's perfect for you
              </h2>
              <p className="text-black-50">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
                enim pariatur similique debitis vel nisi qui reprehenderit.
              </p>
            </div>
          </div>

          {/* Image & Features */}
          <div className="row justify-content-between mb-5">
            <div className="col-lg-7 mb-5 mb-lg-0 order-lg-2">
              <div className="img-about dots">
                <img
                  src="ui/images/hero_bg_3.jpg"
                  alt="Image"
                  className="img-fluid"
                />
              </div>
            </div>

            <div className="col-lg-4">
              <div className="d-flex feature-h mb-3">
                <span className="wrap-icon me-3">
                  <span className="icon-home2"></span>
                </span>
                <div className="feature-text">
                  <h3 className="heading">2M Properties</h3>
                  <p className="text-black-50">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Nostrum iste.
                  </p>
                </div>
              </div>

              <div className="d-flex feature-h mb-3">
                <span className="wrap-icon me-3">
                  <span className="icon-person"></span>
                </span>
                <div className="feature-text">
                  <h3 className="heading">Top Rated Agents</h3>
                  <p className="text-black-50">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Nostrum iste.
                  </p>
                </div>
              </div>

              <div className="d-flex feature-h mb-3">
                <span className="wrap-icon me-3">
                  <span className="icon-security"></span>
                </span>
                <div className="feature-text">
                  <h3 className="heading">Legit Properties</h3>
                  <p className="text-black-50">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Nostrum iste.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Counters */}
          <div className="row section-counter mt-5">
            <div
              className="col-6 col-sm-6 col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="counter-wrap mb-5 mb-lg-0">
                <span className="number">
                  <span className="countup text-primary">3298</span>
                </span>
                <span className="caption text-black-50"># of Buy Properties</span>
              </div>
            </div>

            <div
              className="col-6 col-sm-6 col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="counter-wrap mb-5 mb-lg-0">
                <span className="number">
                  <span className="countup text-primary">2181</span>
                </span>
                <span className="caption text-black-50"># of Sell Properties</span>
              </div>
            </div>

            <div
              className="col-6 col-sm-6 col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div className="counter-wrap mb-5 mb-lg-0">
                <span className="number">
                  <span className="countup text-primary">9316</span>
                </span>
                <span className="caption text-black-50"># of All Properties</span>
              </div>
            </div>

            <div
              className="col-6 col-sm-6 col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <div className="counter-wrap mb-5 mb-lg-0">
                <span className="number">
                  <span className="countup text-primary">7191</span>
                </span>
                <span className="caption text-black-50"># of Agents</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section">
        <div
          className="row justify-content-center footer-cta"
          data-aos="fade-up"
        >
          <div className="col-lg-7 mx-auto text-center">
            <h2 className="mb-4">
              Be a part of our growing real estate agents
            </h2>
            <p>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary text-white py-3 px-4"
              >
                Apply for Real Estate Agent
              </a>
            </p>
          </div>
          {/* /.col-lg-7 */}
        </div>
        {/* /.row */}
      </div>

    </>

  );
};

export default Information;
