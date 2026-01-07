
const ServicePage = () => {
  return (
    <>
      <div
        className="hero page-inner overlay"
        style={{ backgroundImage: "url('/ui/images/hero_bg_1.jpg')" }}
      >
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-9 text-center mt-5">
              <h1 className="heading" data-aos="fade-up">Services</h1>

              <nav
                aria-label="breadcrumb"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <ol className="breadcrumb text-center justify-content-center">
                  <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                  <li
                    className="breadcrumb-item active text-white-50"
                    aria-current="page"
                  >
                    Services
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
      <section className="features-1">
        <div className="container">
          <div className="row">
            <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
              <div className="box-feature">
                <span className="flaticon-house"></span>
                <h3 className="mb-3">Our Properties</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Voluptates, accusamus.
                </p>
                <p><a href="#" className="learn-more">Learn More</a></p>
              </div>
            </div>
            <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="500">
              <div className="box-feature">
                <span className="flaticon-building"></span>
                <h3 className="mb-3">Property for Sale</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Voluptates, accusamus.
                </p>
                <p><a href="#" className="learn-more">Learn More</a></p>
              </div>
            </div>
            <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="400">
              <div className="box-feature">
                <span className="flaticon-house-3"></span>
                <h3 className="mb-3">Real Estate Agent</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Voluptates, accusamus.
                </p>
                <p><a href="#" className="learn-more">Learn More</a></p>
              </div>
            </div>
            <div className="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="600">
              <div className="box-feature">
                <span className="flaticon-house-1"></span>
                <h3 className="mb-3">House for Sale</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Voluptates, accusamus.
                </p>
                <p><a href="#" className="learn-more">Learn More</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export default ServicePage