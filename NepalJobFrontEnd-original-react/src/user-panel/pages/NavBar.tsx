import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import { UserPanelUrls } from "../../utils/MyUrls";
import logo from "../../assets/logo.png";
// import "../css/bootstrap.min.css";
// import "../css/style.css";

const NavBarHome = () => {
  return (
    <Navbar
      expand="lg"
      className="bg-body-tertiary navbar navbar-expand-lg bg-white navbar-light shadow sticky-top p-0"
    >
      {/* <Container> */}
     <Navbar.Brand
  as={Link}
  to={UserPanelUrls.urlHomePage}
  className="navbar-brand d-flex align-items-center justify-content-center py-0 px-4 px-lg-5"
  style={{
    backgroundColor: "#F7F7F7",
    marginRight: "0px",
    height: "80px",         // Set a consistent navbar height
  }}
>
  <img
    src={logo}
    alt="logo"
    style={{
       height: "150px",
    width: "auto",
    objectFit: "contain",
      display: "block",
    }}
  />
</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse
        id="basic-navbar-nav"
        style={{ backgroundColor: "#F7F7F7" }}
      >
        <Nav className=" navbar-nav ms-auto p-4 p-lg-0">
          <Nav.Link as={Link} to={UserPanelUrls.urlHomePage}>
            Home
          </Nav.Link>
          <Nav.Link as={Link} to={UserPanelUrls.urlAboutPage}>
            About
          </Nav.Link>
          <Nav.Link as={Link} to={UserPanelUrls.urlGalleryPage}>
            Gallery
          </Nav.Link>
          <Nav.Link as={Link} to={UserPanelUrls.urlJobsPage}>
            Jobs
          </Nav.Link>
          <Nav.Link as={Link} to={UserPanelUrls.urlRequestJobPage}>
            Request Job
          </Nav.Link>
          <Nav.Link as={Link} to={UserPanelUrls.urlContactPage}>
            Contact
          </Nav.Link>

          {/* 
          <NavDropdown title="Dropdown" id="basic-nav-dropdown">
            <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.2">
              Another action
            </NavDropdown.Item>
            <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.4">
              Separated link
            </NavDropdown.Item>
          </NavDropdown> */}
        </Nav>
      </Navbar.Collapse>
      {/* </Container> */}
    </Navbar>
  );
};

export default NavBarHome;
