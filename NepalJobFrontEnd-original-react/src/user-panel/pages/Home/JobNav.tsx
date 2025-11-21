import { ButtonGroup, Tab, Tabs } from "react-bootstrap";
import "../../css/bootstrap.min.css";
import "../../css/style.css";
import { useEffect, useState } from "react";
import {
  getVacancyByJobNature,
  getVacancyByStatus,
} from "../../../admin-panel/VacancyManager/APis/VacancyApi";
import {
  JobNature,
  TypeVacancy,
  VacancyStatus,
} from "../../../admin-panel/VacancyManager/Types/VacancyTypes";
import { UserPanelUrls } from "../../../utils/MyUrls";
import { useNavigate } from "react-router";
import { getImageUrl } from "../../../utils/Constants";

const JobNav = () => {
  const [featuredVacancyDetail, setFeaturedVacancyDetail] =
    useState<TypeVacancy[]>();
  const [fullTimeVacancyDetail, setFullTimeVacancyDetail] =
    useState<TypeVacancy[]>();
  const [partTimeVacancyDetail, setPartTimeVacancyDetail] =
    useState<TypeVacancy[]>();
  const getVacancyStatus = () => {
    getVacancyByStatus(VacancyStatus.ACTIVE).then((res) => {
      setFeaturedVacancyDetail(res.data.slice(0, 5));
    });
  };

  const getVacancyByJobType = (jobType: JobNature) => {
    getVacancyByJobNature(jobType).then((res) => {
      if (jobType == JobNature.FULL_TIME) {
        setFullTimeVacancyDetail(res.data.slice(0, 5));
      } else {
        setPartTimeVacancyDetail(res.data.slice(0, 5));
      }
    });
  };

  const navigate = useNavigate();
  useEffect(() => {
    getVacancyStatus();
    getVacancyByJobType(JobNature.FULL_TIME);
    getVacancyByJobType(JobNature.HALF_TIME);
  }, []);

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div
          className="tab-class text-center wow fadeInUp"
          data-wow-delay="0.3s"
        >
          <Tabs
            defaultActiveKey="featured"
            transition={true}
            id="noanim-tab-example"
            className="nav nav-pills d-inline-flex justify-content-center border-bottom mb-5"
          >
            <Tab eventKey="featured" title="Featured">
              <div id="tab-3" className="tab-pane fade show p-0">
                {featuredVacancyDetail != undefined
                  ? featuredVacancyDetail.map((vacancy, index) => (
                      <div className="job-item p-4 mb-4" key={index}>
                        <div className="row g-4">
                          <div className="col-sm-12 col-md-8 d-flex align-items-center">
                            <img
                              className="flex-shrink-0 img-fluid border rounded"
                              src={getImageUrl + vacancy.companyDetail?.filename}
                              alt=""
                              style={{ width: 80, height: 80 }}
                            />
                            <div className="text-start ps-4">
                              <h5 className="">{vacancy.name}</h5>
                              <h6 className="mb-3">
                                {vacancy.companyDetail?.companyName}
                              </h6>
                              <span className="text-truncate me-3">
                                <i className="fa fa-map-marker-alt text-primary me-2" />
                                {vacancy.address}
                              </span>
                              <span className="text-truncate me-3">
                                <i className="far fa-clock text-primary me-2" />
                                {vacancy.time}
                              </span>
                              <span className="text-truncate me-0">
                                <i className="far fa-money-bill-alt text-primary me-2" />
                                Rs {vacancy.salary}
                              </span>
                            </div>
                          </div>
                          <div className="col-sm-12 col-md-4 d-flex flex-column align-items-start align-items-md-end justify-content-center">
                            <div className="d-flex mb-3">
                              <a
                                className="btn btn-primary"
                                href=""
                                onClick={() => {
                                  navigate(
                                    `${UserPanelUrls.urlVacancyDetailPage_}${vacancy.id}`
                                  );
                                }}
                              >
                                Apply Now
                              </a>
                            </div>
                            <small className="text-truncate">
                              <i className="far fa-calendar-alt text-primary me-2" />
                              Dead Line:{" "}
                              {vacancy.dateLine != null
                                ? new Date(vacancy.dateLine).toDateString()
                                : "No dead Line"}
                            </small>
                          </div>
                        </div>
                      </div>
                    ))
                  : ""}
                <ButtonGroup
                  className="btn btn-primary py-3 px-5"
                  onClick={() => {
                    navigate(`${UserPanelUrls.urlJobsPage}`);
                  }}
                >
                  Browse More Jobs
                </ButtonGroup>
              </div>
            </Tab>
            <Tab
              eventKey="full_time"
              title="Full Time"
              //   className="d-flex align-items-center text-start mx-3 me-0 pb-3"
            >
              {fullTimeVacancyDetail != undefined
                ? fullTimeVacancyDetail.map((vacancy, index) => (
                    <div className="job-item p-4 mb-4" key={index}>
                      <div className="row g-4">
                        <div className="col-sm-12 col-md-8 d-flex align-items-center">
                          <img
                            className="flex-shrink-0 img-fluid border rounded"
                            src={getImageUrl + vacancy.image}
                            alt=""
                            style={{ width: 80, height: 80 }}
                          />
                          <div className="text-start ps-4">
                            <h5 className="mb-3">{vacancy.name}</h5>
                            <span className="text-truncate me-3">
                              <i className="fa fa-map-marker-alt text-primary me-2" />
                              {vacancy.address}
                            </span>
                            <span className="text-truncate me-3">
                              <i className="far fa-clock text-primary me-2" />
                              {vacancy.time}
                            </span>
                            <span className="text-truncate me-0">
                              <i className="far fa-money-bill-alt text-primary me-2" />
                              Rs {vacancy.salary}
                            </span>
                          </div>
                        </div>
                        <div className="col-sm-12 col-md-4 d-flex flex-column align-items-start align-items-md-end justify-content-center">
                          <div className="d-flex mb-3">
                            <a
                              className="btn btn-primary"
                              href=""
                              onClick={() => {
                                navigate(
                                  `${UserPanelUrls.urlVacancyDetailPage_}${vacancy.id}`
                                );
                              }}
                            >
                              Apply Now
                            </a>
                          </div>
                          <small className="text-truncate">
                            <i className="far fa-calendar-alt text-primary me-2" />
                            Dead Line:{" "}
                            {vacancy.dateLine != null
                              ? new Date(vacancy.dateLine).toDateString()
                              : "No Dead Line"}
                          </small>
                        </div>
                      </div>
                    </div>
                  ))
                : ""}
              <ButtonGroup
                className="btn btn-primary py-3 px-5"
                onClick={() => {
                  navigate(`${UserPanelUrls.urlJobsPage}`);
                }}
              >
                Browse More Jobs
              </ButtonGroup>
            </Tab>
            <Tab
              eventKey="part_time"
              title="Part Time"
              //   className="d-flex align-items-center text-start mx-3 me-0 pb-3"
            >
              {partTimeVacancyDetail != undefined
                ? partTimeVacancyDetail.map((vacancy, index) => (
                    <div className="job-item p-4 mb-4" key={index}>
                      <div className="row g-4">
                        <div className="col-sm-12 col-md-8 d-flex align-items-center">
                          <img
                            className="flex-shrink-0 img-fluid border rounded"
                            src={getImageUrl + vacancy.image}
                            alt=""
                            style={{ width: 80, height: 80 }}
                          />
                          <div className="text-start ps-4">
                            <h5 className="mb-3">{vacancy.name}</h5>
                            <span className="text-truncate me-3">
                              <i className="fa fa-map-marker-alt text-primary me-2" />
                              {vacancy.address}
                            </span>
                            <span className="text-truncate me-3">
                              <i className="far fa-clock text-primary me-2" />
                              {vacancy.time}
                            </span>
                            <span className="text-truncate me-0">
                              <i className="far fa-money-bill-alt text-primary me-2" />
                              Rs {vacancy.salary}
                            </span>
                          </div>
                        </div>
                        <div className="col-sm-12 col-md-4 d-flex flex-column align-items-start align-items-md-end justify-content-center">
                          <div className="d-flex mb-3">
                            <ButtonGroup
                              className="btn btn-primary"
                              onClick={() => {
                                navigate(
                                  `${UserPanelUrls.urlVacancyDetailPage_}${vacancy.id}`
                                );
                              }}
                            >
                              Apply Now
                            </ButtonGroup>
                          </div>
                          <small className="text-truncate">
                            <i className="far fa-calendar-alt text-primary me-2" />
                            Dead Line:{" "}
                            {vacancy.dateLine != null
                              ? new Date(vacancy.dateLine).toDateString()
                              : "No dead Line"}
                          </small>
                        </div>
                      </div>
                    </div>
                  ))
                : ""}
              <ButtonGroup
                className="btn btn-primary py-3 px-5"
                onClick={() => {
                  navigate(`${UserPanelUrls.urlJobsPage}`);
                }}
              >
                Browse More Jobs
              </ButtonGroup>
            </Tab>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default JobNav;
