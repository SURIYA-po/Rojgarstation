import { Carousel } from "react-bootstrap";
import image1 from "../../img/carousel-1.jpg";
import image2 from "../../img/carousel-2.jpg";

const OwlCarousel = () => {
  return (
    <Carousel
      interval={1000}
      fade
      className="owl-carousel header-carousel position-relative"
    >
      <Carousel.Item className="owl-carousel-item position-relative">
        <img className="img-fluid" src={image1} alt="" />
        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
          style={{ background: "rgba(43, 57, 64, 0.5)" }}
        >
          <div className="container">
            <div className="row justify-content-start">
              <div className="col-10 col-lg-8">
                <h1 className="display-3 text-white animated slideInDown mb-4">
                  Find The Perfect Job That You Deserved
                </h1>
                <p className="fs-5 fw-medium text-white mb-4 pb-2">
                  Unlock Your Potential: Discovering the Ideal Career Path
                  Tailored Just for You. Explore a World of Opportunities, Where
                  Your Skills Meet Their Perfect Match.
                </p>
                <a
                  href=""
                  className="btn btn-primary py-md-3 px-md-5 me-3 animated slideInLeft"
                >
                  Search A Job
                </a>
              </div>
            </div>
          </div>
        </div>
      </Carousel.Item>
      <Carousel.Item
        interval={1000}
        className="owl-carousel-item position-relative"
      >
        <img className="img-fluid" src={image2} alt="" />
        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
          style={{ background: "rgba(43, 57, 64, 0.5)" }}
        >
          <div className="container">
            <div className="row justify-content-start">
              <div className="col-10 col-lg-8">
                <h1 className="display-3 text-white animated slideInDown mb-4">
                  Transforming Careers, Building Futures: Facilitating Job
                  Matching and Talent Sourcing
                </h1>
                <p className="fs-5 fw-medium text-white mb-4 pb-2">
                  Discover Your Ideal Startup Role: Matching You with the
                  Perfect Job Opportunity
                </p>
                <a
                  href=""
                  className="btn btn-primary py-md-3 px-md-5 me-3 animated slideInLeft"
                >
                  Search A Job
                </a>
              </div>
            </div>
          </div>
        </div>
      </Carousel.Item>
    </Carousel>
  );
};

export default OwlCarousel;
