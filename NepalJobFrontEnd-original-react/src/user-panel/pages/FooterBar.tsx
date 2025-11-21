import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AllUrls, UserPanelUrls } from "../../utils/MyUrls";

const FootertBar = () => {
  return (
    <>
      <a
        href="https://api.whatsapp.com/send?phone=51955081075&text=Hola%21%20Quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20Varela%202."
        className="whats-app-float"
        target="_blank"
      >
        <i className="fa fa-whatsapp my-float"></i>
      </a>
      <div
        className="container-fluid bg-dark text-white-50 footer pt-5 mt-5 wow fadeIn"
        data-wow-delay="0.1s"
      >
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-4">Company</h5>
              <Nav.Link
                as={Link}
                to={UserPanelUrls.urlAboutPage}
                className="btn btn-link text-white-50"
                href=""
              >
                About Us
              </Nav.Link>
              <Nav.Link
                as={Link}
                to={UserPanelUrls.urlContactPage}
                className="btn btn-link text-white-50"
                href=""
              >
                Contact Us
              </Nav.Link>
              <Nav.Link
                as={Link}
                to={AllUrls.urlLoginPage}
                className="btn btn-link text-white-50"
                href=""
              >
                Admin Login
              </Nav.Link>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-4">Quick Links</h5>
              <Nav.Link
                as={Link}
                to={UserPanelUrls.urlAboutPage}
                className="btn btn-link text-white-50"
              >
                About Us
              </Nav.Link>
              <Nav.Link
                as={Link}
                to={UserPanelUrls.urlContactPage}
                className="btn btn-link text-white-50"
              >
                Contact Us
              </Nav.Link>
              <Nav.Link
                as={Link}
                to={AllUrls.urlLoginPage}
                className="btn btn-link text-white-50"
              >
                Admin Login
              </Nav.Link>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-4">Contact</h5>
              <p className="mb-2">
                <i className="fa fa-map-marker-alt me-3" />
                New Road Kathmandu
              </p>
              <p className="mb-2">
                <i className="fa fa-phone-alt me-3" />
                +977 9826110703
              </p>
              <p className="mb-2">
                <i className="fa fa-envelope me-3" />
                pokhrelsurya703@gmail.com
              </p>
              <div className="d-flex pt-2">
                <a
                  className="btn btn-outline-light btn-social"
                  target="_blank"
                  href="https://wa.me/qr/3XUXQ2TEAAWGF1"
                >
                  <i className="fab fa-whatsapp" />
                </a>
                <a
                  className="btn btn-outline-light btn-social"
                  target="_blank"
                  href="https://www.facebook.com/profile.php?id=61550751465698&mibextid=ZbWKwL"
                >
                  <i className="fab fa-facebook-f" />
                </a>
                <a
                  className="btn btn-outline-light btn-social"
                  target="_blank"
                  href="https://www.instagram.com/nepaljobhr?igsh=MTMyb3c2eGluOG5qNQ=="
                >
                  <i className="fab fa-instagram" />
                </a>
                <a
                  className="btn btn-outline-light btn-social"
                  href="viber://add?number=9779861516228"
                >
                  <i className="fab fa-viber" />
                </a>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-4">Newsletter</h5>
              <p>Suscribe Our News Letter</p>
              <div
                className="position-relative mx-auto"
                style={{ maxWidth: 400 }}
              >
                <input
                  className="form-control bg-transparent w-100 py-3 ps-4 pe-5"
                  type="text"
                  placeholder="Your email"
                />
                <button
                  type="button"
                  className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2"
                >
                  Suscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="copyright">
            <div className="row">
              <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                ©{" "}
                <a className="border-bottom" href="#">
                  Rojgar Station              </a>
                , All Right Reserved. Designed By
                <a className="border-bottom" href="">
                  Surya Pokhrel
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a
        className="btn-lg btn-lg-square back-to-top whats-app-float"
        target="_blank"
        href="https://wa.me/qr/3XUXQ2TEAAWGF1"
      >
        <i className="bi bi-whatsapp my-float" style={{ color: "white" }}></i>
      </a>

      {/* Footer End */}
    </>
  );
};
export default FootertBar;
