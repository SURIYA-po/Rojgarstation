import { Route, Routes } from "react-router";
import { BrowserRouter } from "react-router-dom";
import SaveCompanyDetailPage from "./admin-panel/pages/companydetailpages/SaveCompanyDetailPage";
import { AllUrls, UserPanelUrls } from "./utils/MyUrls";
import Typography from "./admin-panel/Layout/Layout";
import EditCompanyDetailPage from "./admin-panel/pages/companydetailpages/EditCompanyDetailPage";
import CompanyDetailListPage from "./admin-panel/pages/companydetailpages/CompanyDetailListPage";
import SaveVacancyPage from "./admin-panel/pages/vacancydetailpages/SaveVacancyPage";
import EditVacancyPage from "./admin-panel/pages/vacancydetailpages/EditVacancyPage";
import ViewAllVacancyPage from "./admin-panel/pages/vacancydetailpages/ViewAllVacancyPage";
import LoginPage from "./admin-panel/pages/LoginRegisterPage/LoginPage";
import RegisterPage from "./admin-panel/pages/LoginRegisterPage/RegisterPage";
import UserManagementPage from "./admin-panel/pages/LoginRegisterPage/UserManagementPage";
import HomePage from "./user-panel/pages/Home/HomePage";
import SaveJobSeekerPage from "./admin-panel/pages/jobseeker/SaveJobSeekerPage";
import ViewJobSeekerPage from "./admin-panel/pages/jobseeker/ViewJobSeekerPage";
import EditJObSeekerPage from "./admin-panel/pages/jobseeker/EditJobSeekerPage";
import JobDetailPage from "./user-panel/pages/JobDetailPage/JobDetailPage";
import AboutPage from "./user-panel/pages/about/AboutPage";
import ContactPage from "./user-panel/pages/contact/ContactPage";
import JobListPage from "./user-panel/pages/joblistpage/JobListPage";
import CompanyPanelSaveVacancyPage from "./company-panel/VacancyManager/Pages/CompanyPanelSaveVacancyPage";
import EditCompanyVacancyPage from "./company-panel/VacancyManager/Pages/EditCompanyVacancyPage";
import ViewCompanyVacancyPage from "./company-panel/VacancyManager/Pages/ViewCompanyVacancyPage";
import GalleryPage from "./user-panel/pages/Gallery/GalleryPage";
import RequestJob from "./user-panel/pages/RequestJob/RequestJob";
import JobListCategoryPage from "./user-panel/pages/JobListPageCategory/JobListCategoryPage";
import CategoryManager from "./admin-panel/CategoryManager/components/CategoryManager";

function App() {
  // const HomePage = React.lazy(() => import("./user-panel/pages/Home/HomePage"));

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Typography />}>{LayoutPath}</Route>
          <Route path={AllUrls.urlUserRegister} element={<RegisterPage />} />
          <Route path={AllUrls.urlLoginPage} element={<LoginPage />} />
          <Route path={UserPanelUrls.urlHomePage} element={<HomePage />} />
          <Route
            path={UserPanelUrls.urlVacancyDetailPage_ + ":id"}
            element={<JobDetailPage />}
          />
          <Route
            path={UserPanelUrls.urlJobsByCategoryPage_ + ":id"}
            element={<JobListCategoryPage />}
          />

          <Route path={UserPanelUrls.urlAboutPage} element={<AboutPage />} />
          <Route
            path={UserPanelUrls.urlContactPage}
            element={<ContactPage />}
          />
          <Route path={UserPanelUrls.urlJobsPage} element={<JobListPage />} />
          <Route
            path={UserPanelUrls.urlRequestJobPage}
            element={<RequestJob />}
          />

          <Route
            path={UserPanelUrls.urlGalleryPage}
            element={<GalleryPage />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

const LayoutPath = (
  <>
    <Route
      path={AllUrls.urlEditCompanyDetail_ + ":id"}
      element={<EditCompanyDetailPage />}
    />
    <Route
      path={AllUrls.urlAllCompanyDetailPage}
      element={<CompanyDetailListPage />}
    />
    <Route
      path={AllUrls.urlSaveCompanyDetailPage}
      element={<SaveCompanyDetailPage />}
    />
    <Route path={AllUrls.urlSaveVacancy} element={<SaveVacancyPage />} />
    <Route
      path={AllUrls.urlEditVacancyDetail_ + ":id"}
      element={<EditVacancyPage />}
    />
    <Route
      path={AllUrls.urlViewAllVacancyDetail}
      element={<ViewAllVacancyPage />}
    />
    <Route
      path={AllUrls.urlUserManagementPage}
      element={<UserManagementPage />}
    />
    <Route
      path={AllUrls.urlAdminBlankPage}
      element={<h1 style={{ textAlign: "center" }}>Welcome!!!!</h1>}
    />
    <Route path={AllUrls.urlAddJobSeeker} element={<SaveJobSeekerPage />} />
    <Route path={AllUrls.urlViewJobSeeker} element={<ViewJobSeekerPage />} />
    <Route
      path={AllUrls.urlEditJobSeeker_ + ":id"}
      element={<EditJObSeekerPage />}
    />

    <Route
      path={AllUrls.urlComapanyVacancySavePage}
      element={<CompanyPanelSaveVacancyPage />}
    />
    <Route
      path={AllUrls.urlEditCompanyVacancyPage_ + ":id"}
      element={<EditCompanyVacancyPage />}
    />
    <Route
      path={AllUrls.urlViewCompanyVacancyPage}
      element={<ViewCompanyVacancyPage />}
    />
    <Route path={AllUrls.urlSaveCategory} element={<CategoryManager />} />
  </>
);
