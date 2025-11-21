import "../../css/bootstrap.min.css";
import "../../css/style.css";
import about1 from "../../img/about-1.jpg";
import about2 from "../../img/about-2.jpg";
import about3 from "../../img/about-3.jpg";
import about4 from "../../img/about-4.jpg";
import FootertBar from "../FooterBar";
import NavBarHome from "../NavBar";
const AboutPage = () => {
  return (
    <div className="container-xxl bg-white p-0">
      <NavBarHome />
      {/* Header End */}
      <div className="container-xxl py-5 bg-dark page-header mb-5">
        <div className="container my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">
            About Us
          </h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb text-uppercase">
              <li className="breadcrumb-item">
                <a href="#">Home</a>
              </li>
              <li
                className="breadcrumb-item text-white active"
                aria-current="page"
              >
                About
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Header End */}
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
                it easier than ever to discover talent and secure the ideal job.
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
                Our dedicated customer service team is available to address any
                queries or concerns you may have.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}
      <FootertBar />
    </div>
  );
};

export default AboutPage;
