import { useState } from "react";
import { saveImageurl } from "../../../utils/Constants";
import "../../css/bootstrap.min.css";
import "../../css/style.css";
import axios from "axios";
import { message } from "antd";
import { apiSaveJobSeeker } from "../../../admin-panel/JobSeekerManagement/Apis/ApiJobSeeker";
import { TypeJobSeeker } from "../../../admin-panel/JobSeekerManagement/Types/JobSeekerType";
import NavBarHome from "../NavBar";
import FootertBar from "../FooterBar";

const RequestJob = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNo: "",
    cv: "",
    coverLetter: "",
    jobType: "",
    address: "",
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
      const cvFileName = cvUploadResponse.data.data;

      const vacancy: TypeJobSeeker = {
        name: formData.name,
        address: formData.address,
        phoneNo: formData.phoneNo,
        email: formData.email,
        cvFile: cvFileName,
        jobDescription: formData.coverLetter,
        jobType: formData.jobType,
      };
      console.log(vacancy);
      apiSaveJobSeeker(vacancy).then(() => {
        message.success("Wait For Our Call");
      });
    } catch (error) {
      console.error("Error saving form:", error);
    }
  };
  return (
    <>
      <div className="container-xxl bg-white p-0">
        <NavBarHome />
        {/* Header End */}
        <div className="container-xxl py-5 bg-dark page-header mb-5">
          <div className="container my-5 pt-5 pb-4">
            <h1 className="display-3 text-white mb-3 animated slideInDown">
              Job Reqeust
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
                  Request For A Job
                </li>
              </ol>
            </nav>
          </div>
        </div>
        {/* Header End */}
        {/* Job Detail Start */}

        <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
          <div className="container">
            <div className="row gy-5 gx-4">
              <div className="col-lg-8">
                <div className="">
                  <h4 className="mb-4">Request For The Job</h4>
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

                      <div className="col-12 col-sm-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Address"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Job Type"
                          name="jobType"
                          value={formData.jobType}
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
            </div>
          </div>
        </div>
        {/* Job Detail End */}
        <FootertBar />
      </div>
    </>
  );
};

export default RequestJob;
