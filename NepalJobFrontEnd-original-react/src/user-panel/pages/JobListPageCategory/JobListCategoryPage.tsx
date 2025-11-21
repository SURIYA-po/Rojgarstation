import { useParams } from "react-router";
import "../../css/bootstrap.min.css";
import "../../css/style.css";
import FootertBar from "../FooterBar";
import NavBarHome from "../NavBar";
import JobListNavCategory from "./JobListNavCategory";

const JobListCategoryPage = () => {
  const { id } = useParams();

  return (
    <div className="container-xxl bg-white p-0">
      <NavBarHome />
      <>
        {/* Header End */}
        <div className="container-xxl py-5 bg-dark page-header mb-5">
          <div className="container my-5 pt-5 pb-4">
            <h1 className="display-3 text-white mb-3 animated slideInDown">
              Job List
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
                  Job List
                </li>
              </ol>
            </nav>
          </div>
        </div>
        {/* Header End */}
      </>

      <JobListNavCategory id={id === undefined ? "0" : id} />
      <FootertBar />
    </div>
  );
};

export default JobListCategoryPage;
