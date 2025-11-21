import { Image } from "antd";
import FootertBar from "../FooterBar";
import NavBarHome from "../NavBar";

const GalleryPage = () => {
  return (
    <div className="container-xxl bg-white p-0">
      <NavBarHome />
      {/* Header End */}
      {/* <div className="container-xxl py-5 bg-dark page-header mb-5">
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
      </div> */}
      {/* Header End */}
      <div className="container mt-5">
        <Image
          width={300}
          src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
        />
      </div>
      <FootertBar />
    </div>
  );
};

export default GalleryPage;
