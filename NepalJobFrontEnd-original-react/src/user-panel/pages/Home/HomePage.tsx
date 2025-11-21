import "../../css/bootstrap.min.css";
import "../../css/style.css";
import about1 from "../../img/about-1.jpg";
import about2 from "../../img/about-2.jpg";
import about3 from "../../img/about-3.jpg";
import about4 from "../../img/about-4.jpg";
import OwlCarousel from "./Carousel";
import JobNav from "./JobNav";
import NavBarHome from "../NavBar";
import FootertBar from "../FooterBar";
import WhyUs from "./WhyUs";
import Counter from "./Counter";
import Team from "./Team";
import Category from "./Category";

const HomePage = () => {
  return (
    <>
      {/* Icon Font Stylesheet */}

      <div className="container-xxl bg-white p-0">
        {/* Spinner Start */}
        {/* <div
  id="spinner"
  class="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center"
>
  <div
    class="spinner-border text-primary"
    style="width: 3rem; height: 3rem"
    role="status"
  >
    <span class="sr-only">Loading...</span>
  </div>
</div> */}
        {/* Spinner End */}
        {/* Navbar Start */}
        <NavBarHome />
        {/* Navbar End */}
        {/* Carousel Start */}
        <div className="container-fluid p-0">
          <OwlCarousel />
        </div>
        {/* Carousel End */}
        {/* Category Start */}

        <Category />
        {/* Category End */}
        {/* About Start */}
        <div className="container-xxl py-5">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
                <div className="row g-0 about-bg rounded overflow-hidden">
                  <div className="col-6 text-start">
                    <img className="img-fluid w-100" src={about1} />
                  </div>
                  <div className="col-6 text-start">
                    <img
                      className="img-fluid"
                      src={about2}
                      style={{ width: "85%", marginTop: "15%" }}
                    />
                  </div>
                  <div className="col-6 text-end">
                    <img
                      className="img-fluid"
                      src={about3}
                      style={{ width: "85%" }}
                    />
                  </div>
                  <div className="col-6 text-end">
                    <img className="img-fluid w-100" src={about4} />
                  </div>
                </div>
              </div>
              <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                <h1 className="mb-4">
                  We Help To Get The Best Job And Find A Talent
                </h1>
                <p className="mb-4">
                  Our comprehensive platform connects talented individuals with
                  top-notch job opportunities, ensuring both employers and job
                  seekers find their perfect fit. With innovative tools and
                  personalized support, we streamline the hiring process, making
                  it easier than ever to discover talent and secure the ideal
                  job.
                </p>
                <p>
                  <i className="fa fa-check text-primary me-3" />
                  We simplify the recruitment journey for both employers and
                  candidates, saving time and effort.
                </p>
                <p>
                  <i className="fa fa-check text-primary me-3" />
                  Receive guidance and assistance from our team of experts
                  throughout your job search.
                </p>
                <p>
                  <i className="fa fa-check text-primary me-3" />
                  Our dedicated customer service team is available to address
                  any queries or concerns you may have.
                </p>
                <a className="btn btn-primary py-3 px-5 mt-3" href="">
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* About End */}

        <Counter />
        {/* Why Us */}

        {/* End Why Us */}
        {/* Jobs Start */}

        <JobNav />
        <WhyUs />
        <Team />
        {/* Jobs End */}
        {/* Testimonial Start */}
        {/* <div class="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
  <div class="container">
    <h1 class="text-center mb-5">Our Clients Say!!!</h1>
    <div class="owl-carousel testimonial-carousel">
      <div class="testimonial-item bg-light rounded p-4">
        <i class="fa fa-quote-left fa-2x text-primary mb-3"></i>
        <p>Great Company. Got a job very early</p>
        <div class="d-flex align-items-center">
          <img
            class="img-fluid flex-shrink-0 rounded"
            src="img/testimonial-1.jpg"
            style="width: 50px; height: 50px"
          />
          <div class="ps-3">
            <h5 class="mb-1">AMan kaks</h5>
            <small>No Job</small>
          </div>
        </div>
      </div>
      <div class="testimonial-item bg-light rounded p-4">
        <i class="fa fa-quote-left fa-2x text-primary mb-3"></i>
        <p>Found a job as soon as i applied. Thank You Nepal Job!.</p>
        <div class="d-flex align-items-center">
          <img
            class="img-fluid flex-shrink-0 rounded"
            src="img/testimonial-2.jpg"
            style="width: 50px; height: 50px"
          />
          <div class="ps-3">
            <h5 class="mb-1">Anjal Saps</h5>
            <small>IT</small>
          </div>
        </div>
      </div>
      <div class="testimonial-item bg-light rounded p-4">
        <i class="fa fa-quote-left fa-2x text-primary mb-3"></i>
        <p>Beautiful</p>
        <div class="d-flex align-items-center">
          <img
            class="img-fluid flex-shrink-0 rounded"
            src="img/testimonial-3.jpg"
            style="width: 50px; height: 50px"
          />
          <div class="ps-3">
            <h5 class="mb-1">Hari Man</h5>
            <small>Pathao Rider</small>
          </div>
        </div>
      </div>
      <div class="testimonial-item bg-light rounded p-4">
        <i class="fa fa-quote-left fa-2x text-primary mb-3"></i>
        <p>Got a great job.</p>
        <div class="d-flex align-items-center">
          <img
            class="img-fluid flex-shrink-0 rounded"
            src="img/testimonial-4.jpg"
            style="width: 50px; height: 50px"
          />
          <div class="ps-3">
            <h5 class="mb-1">Gimic Acharya</h5>
            <small>Fun Times</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</div> */}
        {/* Testimonial End */}
        {/* Footer Start */}
        <FootertBar />
      </div>
      {/* Footer End */}
      {/* Back to Top */}
      {/* <a href="#" className="btn btn-lg btn-primary btn-lg-square back-to-top">
        <i className="bi bi-arrow-up" />
      </a> */}
    </>
  );
};

export default HomePage;
