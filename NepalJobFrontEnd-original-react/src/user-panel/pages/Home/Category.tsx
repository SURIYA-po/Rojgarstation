import { useEffect, useState } from "react";
import { TypeVacancyCategory } from "../../../admin-panel/VacancyManager/Types/VacancyTypes";
import { useNavigate } from "react-router";
import { getAllActiveVacancyCategory } from "../../../admin-panel/VacancyManager/APis/VacancyCategory";
import { UserPanelUrls } from "../../../utils/MyUrls";
import { getImageUrl } from "../../../utils/Constants";

const Category = () => {
  const [vacancyCategory, setVacancyCategory] =
    useState<TypeVacancyCategory[]>();
  const navigate = useNavigate();
  useEffect(() => {
    getAllActiveVacancyCategory().then((res) => {
      setVacancyCategory(res.data);
    });
  }, []);
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
          Explore By Category
        </h1>
        <div className="row g-4">
          {vacancyCategory != undefined
            ? vacancyCategory
                .filter((category) =>
                  category.totalVacancy != undefined
                    ? category.totalVacancy > 0
                    : 0
                ) // Filter categories with totalVacancy > 0
                .map((category) => (
                  <div
                    key={category.id}
                    className="col-lg-3 col-sm-6 wow fadeInUp"
                    data-wow-delay="0.1s"
                  >
                    <div
                      style={{
                        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${
                          getImageUrl + category.icon
                        })`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: "5px",
                      }}
                    >
                      <a
                        className="cat-item rounded p-4"
                        href="#"
                        onClick={() => {
                          navigate(
                            `${
                              UserPanelUrls.urlJobsByCategoryPage_ + category.id
                            }`
                          );
                        }}
                      >
                        <i
                          className={`fa fa-3x  text-primary mb-4`}
                          style={{ height: "48px", width: "48px" }}
                        />
                        <h6
                          className="mb-3"
                          style={{ color: "white", textAlign: "center" }}
                        >
                          {category.name}
                        </h6>
                        <p
                          className="mb-0"
                          style={{ color: "white", textAlign: "center" }}
                        >
                          {category.totalVacancy} Vacancy
                        </p>
                      </a>
                    </div>
                  </div>
                ))
            : ""}
        </div>
      </div>
    </div>
  );
};

export default Category;
