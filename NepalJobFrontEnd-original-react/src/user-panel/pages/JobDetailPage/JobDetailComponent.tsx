import { useState } from "react";
import {
  JobNature,
  TypeVacancy,
} from "../../../admin-panel/VacancyManager/Types/VacancyTypes";
import { getImageUrl, saveImageurl } from "../../../utils/Constants";
import "../../css/bootstrap.min.css";
import "../../css/style.css";
import axios from "axios";
import { saveUserJobAplicationApi } from "../../../admin-panel/VacancyApplication/Apis/VacancyApplicationApis";
import { message } from "antd";

type JobDetailType = { data: TypeVacancy | undefined };
const JobDetailComponent = ({ data }: JobDetailType) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNo: "",
    cv: "",
    coverLetter: "",
  });

  const handleChange = (e: any) => {
    const { name, value, type } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "file" ? e.target.files[0] : value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      // First, upload the CV file to the API endpoint responsible for saving files
      const cvFormData = new FormData();
      cvFormData.append("file", formData.cv);
      const cvUploadResponse = await axios.post(saveImageurl, cvFormData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      const cvFileName = cvUploadResponse.data.data; // Extract the file name from the API response

      // Construct the vacancy object with the CV file name
      const vacancy = {
        vacancyId: data?.id, // Assuming vacancyId is predefined or generated elsewhere
        name: formData.name,
        address: "Empty Address", // You can set a default value or leave it empty
        phoneNo: formData.phoneNo,
        email: formData.email,
        cv: cvFileName, // Use the extracted file name
        jobDescription: formData.coverLetter, // You can set a default value or leave it empty
      };
      console.log(vacancy);
      saveUserJobAplicationApi(vacancy).then(() => {
        message.success("Wait For Our Call");
      });
      // Now, send the complete form data (including the vacancy object with the CV file name) to the API endpoint responsible for saving the form
      // const response = await axios.post("your-api-url/save-vacancy", vacancy);

      // Handle the response as needed (e.g., show success message, redirect user, etc.)
      // console.log("Form saved successfully:", response.data);
    } catch (error) {
      console.error("Error saving form:", error);
      // Handle error (e.g., show error message to user)
    }
  };
  return (
    <>
      {/* Header End */}
      <div className="container-xxl py-5 bg-dark page-header mb-5">
        <div className="container my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">
            Job Detail
          </h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb text-uppercase">
              <li className="breadcrumb-item">
                <a href="#">Home</a>
              </li>
              <li className="breadcrumb-item">
                <a href="#">Pages</a>
              </li>
              <li
                className="breadcrumb-item text-white active"
                aria-current="page"
              >
                Job Detail
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Header End */}
      {/* Job Detail Start */}
      {data != undefined ? (
        <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
          <div className="container">
            <div className="row gy-5 gx-4">
              <div className="col-lg-8">
                <div className="d-flex align-items-center mb-5">
                  <img
                    className="flex-shrink-0 img-fluid border rounded"
                    src={getImageUrl + data.image}
                    alt=""
                    style={{ width: 80, height: 80 }}
                  />
                  <div className="text-start ps-4">
                    <h3 className="mb-3">{data.name}</h3>
                    <span className="text-truncate me-3">
                      <i className="fa fa-map-marker-alt text-primary me-2" />
                      {data.address}
                    </span>
                    <span className="text-truncate me-3">
                      <i className="far fa-clock text-primary me-2" />
                      {data.jobNature === JobNature.FULL_TIME
                        ? "Full Time"
                        : "Part Time"}
                    </span>
                    <span className="text-truncate me-0">
                      <i className="far fa-money-bill-alt text-primary me-2" />
                      Rs {data.salary}
                    </span>
                  </div>
                </div>
                <div className="mb-5">
                  <h4 className="mb-3">Job description</h4>
                  <p>{data.jobDescription}</p>
                  <h4 className="mb-3">Requirement</h4>
                  <p>{data.requirements}</p>
                  <h4 className="mb-3">Qualifications</h4>
                  <p>{data.qualification}</p>
                </div>
                <div className="">
                  <h4 className="mb-4">Apply For The Job</h4>
                  {/* <form>
                    <div className="row g-3">
                      <div className="col-12 col-sm-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Your Name"
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Your Email"
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Phone Number"
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input type="file" className="form-control bg-white" />
                      </div>
                      <div className="col-12">
                        <textarea
                          className="form-control"
                          rows={5}
                          placeholder="Coverletter"
                          defaultValue={""}
                        />
                      </div>
                      <div className="col-12">
                        <button className="btn btn-primary w-100" type="submit">
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </form> */}
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-12 col-sm-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Your Name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Your Email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Phone Number"
                          name="phoneNo"
                          value={formData.phoneNo}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input
                          type="file"
                          className="form-control bg-white"
                          name="cv"
                          placeholder="Choose CV"
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12">
                        <textarea
                          className="form-control"
                          rows={5}
                          placeholder="Coverletter"
                          name="coverLetter"
                          value={formData.coverLetter}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12">
                        <button className="btn btn-primary w-100" type="submit">
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div className="col-lg-4">
                <div
                  className="bg-light rounded p-5 mb-4 wow slideInUp"
                  data-wow-delay="0.1s"
                >
                  <h4 className="mb-4">Job Summery</h4>
                  <p>
                    <i className="fa fa-angle-right text-primary me-2" />
                    Published On:{" "}
                    {data.entryDate != undefined
                      ? new Date(data.entryDate).toDateString()
                      : ""}
                  </p>
                  <p>
                    <i className="fa fa-angle-right text-primary me-2" />
                    Vacancy: {data.vacancyNo} Position
                  </p>
                  <p>
                    <i className="fa fa-angle-right text-primary me-2" />
                    Job Nature:{" "}
                    {data.jobNature === JobNature.FULL_TIME
                      ? "Full Time"
                      : "Part Time"}
                  </p>
                  <p>
                    <i className="fa fa-angle-right text-primary me-2" />
                    Salary: Rs {data.salary}
                  </p>
                  <p>
                    <i className="fa fa-angle-right text-primary me-2" />
                    Location: {data.address}
                  </p>
                  <p className="m-0">
                    <i className="fa fa-angle-right text-primary me-2" />
                    Dead Line:{" "}
                    {data.dateLine != null
                      ? new Date(data.dateLine).toDateString()
                      : ""}
                  </p>
                </div>
                <div
                  className="bg-light rounded p-5 wow slideInUp"
                  data-wow-delay="0.1s"
                >
                  <h4 className="mb-4">Company Detail</h4>
                  <h6>
                    {" "}
                    {data.companyDetail != undefined
                      ? data.companyDetail.companyName
                      : ""}
                  </h6>
                  <p className="m-0">
                    {data.companyDetail != undefined
                      ? data.companyDetail.companyDescription
                      : ""}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {/* Job Detail End */}
    </>
  );
};

export default JobDetailComponent;
