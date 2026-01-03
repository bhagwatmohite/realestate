import { useEffect, useState } from "react";
import "./Customers.css";

const testimonials = [
  {
    img: "ui/images/person_1-min.jpg",
    name: "James Smith",
    role: "Designer, Co-founder",
    text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia..."
  },
  {
    img: "ui/images/person_2-min.jpg",
    name: "Mike Houston",
    role: "Designer, Co-founder",
    text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia..."
  },
  {
    img: "ui/images/person_3-min.jpg",
    name: "Cameron Webster",
    role: "Designer, Co-founder",
    text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia..."
  },
  {
    img: "ui/images/person_4-min.jpg",
    name: "Dave Smith",
    role: "Designer, Co-founder",
    text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia..."
  }
];

const Customers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);

  // Update items per slide based on screen width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 576) setItemsPerSlide(1);  // Mobile
      else if (window.innerWidth < 992) setItemsPerSlide(2); // Tablet
      else setItemsPerSlide(3); // Desktop
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev =>
        prev + itemsPerSlide >= testimonials.length ? 0 : prev + itemsPerSlide
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [itemsPerSlide]);

  const prevSlide = () => {
    setCurrentIndex(prev =>
      prev - itemsPerSlide < 0 ? testimonials.length - itemsPerSlide : prev - itemsPerSlide
    );
  };

  const nextSlide = () => {
    setCurrentIndex(prev =>
      prev + itemsPerSlide >= testimonials.length ? 0 : prev + itemsPerSlide
    );
  };

  return (
    <div className="section sec-testimonials">
      <div className="container">
        {/* Header */}
        <div className="row mb-5 align-items-center">
          <div className="col-md-6">
            <h2 className="font-weight-bold heading text-primary mb-4 mb-md-0">
              Customer Says
            </h2>
          </div>
          <div className="col-md-6 text-md-end">
            <div id="testimonial-nav">
              <button className="nav-btn prev" onClick={prevSlide}>Prev</button>
              <button className="nav-btn next" onClick={nextSlide}>Next</button>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="testimonial-slider-wrap">
          <div
            className="testimonial-slider"
            style={{
              transform: `translateX(-${(currentIndex * 100) / itemsPerSlide}%)`,
              width: `${(testimonials.length * 100) / itemsPerSlide}%`
            }}
          >
            {testimonials.map((item, index) => (
              <div
                className="item"
                key={index}
                style={{ flex: `0 0 ${100 / itemsPerSlide}%` }}
              >
                <div className="testimonial text-center">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="img-fluid rounded-circle mb-3"
                  />
                  <div className="rate mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="icon-star text-warning"></span>
                    ))}
                  </div>
                  <h3 className="h5 text-primary mb-2">{item.name}</h3>
                  <blockquote>
                    <p>&ldquo;{item.text}&rdquo;</p>
                  </blockquote>
                  <p className="text-black-50">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customers;
