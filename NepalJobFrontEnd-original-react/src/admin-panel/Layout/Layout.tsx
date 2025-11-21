import React, { useEffect, useState } from "react";
import { UserOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Avatar, Breadcrumb, Dropdown, Layout, Menu, theme } from "antd";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import { AllUrls } from "../../utils/MyUrls";
import { localStorageLoginSuccess } from "../../utils/LocalStorageConstant";
import { LoginTypeSuccess } from "../LoginManager/LoginBody";

const { Header, Content, Footer, Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[]
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

const adminPanelItems = (): MenuItem[] => {
  const items: MenuItem[] = [
    getItem(
      "Comapny Detail",
      AllUrls.urlSaveCompanyDetailPage,
      <UserOutlined />,
      [
        getItem("Company Details", AllUrls.urlAllCompanyDetailPage),
        getItem("Save Company", AllUrls.urlSaveCompanyDetailPage),
      ]
    ),

    getItem("Vacancy Detail", AllUrls.urlSaveVacancy, <UserOutlined />, [
      // getItem("Company Details", AllUrls.urlAllCompanyDetailPage),
      getItem("View Vacancy", AllUrls.urlViewAllVacancyDetail),
      getItem("Save Vacancy", AllUrls.urlSaveVacancy),
    ]),

    getItem(
      "User Management",
      AllUrls.urlUserManagementPage,
      <UserOutlined />,
      [
        // getItem("Company Details", AllUrls.urlAllCompanyDetailPage),
        getItem("User Management", AllUrls.urlUserManagementPage),
      ]
    ),
    getItem("Job Seeker", "jobSeeker", <UserOutlined />, [
      // getItem("Company Details", AllUrls.urlAllCompanyDetailPage),
      getItem("View Job Seeker", AllUrls.urlViewJobSeeker),
      getItem("Save Job Seeker", AllUrls.urlAddJobSeeker),
    ]),

    getItem("Category", "category", <UserOutlined />, [
      // getItem("Company Details", AllUrls.urlAllCompanyDetailPage),
      getItem("Add Category", AllUrls.urlSaveCategory),
    ]),
  ];
  return items;
};
const staffPanelItems = (): MenuItem[] => {
  const items: MenuItem[] = [
    getItem(
      "Comapny Detail",
      AllUrls.urlSaveCompanyDetailPage,
      <UserOutlined />,
      [
        getItem("Company Details", AllUrls.urlAllCompanyDetailPage),
        getItem("Save Company", AllUrls.urlSaveCompanyDetailPage),
      ]
    ),

    getItem("Vacancy Detail", AllUrls.urlSaveVacancy, <UserOutlined />, [
      // getItem("Company Details", AllUrls.urlAllCompanyDetailPage),
      getItem("View Vacancy", AllUrls.urlViewAllVacancyDetail),
      getItem("Save Vacancy", AllUrls.urlSaveVacancy),
    ]),
  ];
  return items;
};

const companyPanelItems = (): MenuItem[] => {
  const items: MenuItem[] = [
    getItem("Vacany Detail", "Company Vacancy Detail", <UserOutlined />, [
      getItem("Save Vacancies", AllUrls.urlComapanyVacancySavePage),
      getItem("View Vacancies", AllUrls.urlViewCompanyVacancyPage),
    ]),
  ];
  return items;
};

const items: MenuItem[] = [

  getItem(
    "User Management",
    AllUrls.urlUserManagementPage,
    <UserOutlined />,
    [
      // getItem("Company Details", AllUrls.urlAllCompanyDetailPage),
      getItem("User Management", AllUrls.urlUserManagementPage),
    ]
  ),
  getItem(
    "Comapny Detail",
    AllUrls.urlSaveCompanyDetailPage,
    <UserOutlined />,
    [
      getItem("Company Details", AllUrls.urlAllCompanyDetailPage),
      getItem("Save Company", AllUrls.urlSaveCompanyDetailPage),
    ]
  ),
];

const Typography = () => {
  const history = useNavigate();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(items);

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const userDropDownItems: MenuProps["items"] = [
    {
      key: "2",
      label: "Logout",
      onClick: () => {
        localStorage.removeItem(localStorageLoginSuccess);
        // console.log("User Logout Clicked");
        history(`${AllUrls.urlLoginPage}`);
      },
    },
  ];

  useEffect(() => {
    const storedUserData = localStorage.getItem(localStorageLoginSuccess);
    if (storedUserData) {
      const userData: LoginTypeSuccess = JSON.parse(storedUserData);
      if (userData.roles === "ROLE_Admin") {
        setMenuItems(adminPanelItems);
      }
      if (userData.roles === "ROLE_Staff") {
        setMenuItems(staffPanelItems);
      }
      if (userData.roles === "ROLE_Company") {
        setMenuItems(companyPanelItems);
      }
    }
  }, []);
  return (
    <Layout style={{ minHeight: "100vh" }} hasSider>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          defaultSelectedKeys={[location.pathname]}
          onClick={(e) => {
            history(e.key);
          }}
          mode="inline"
          items={menuItems}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: 0,
            background: colorBgContainer,
          }}
        >
          <Dropdown
            trigger={["click"]}
            menu={{ items: userDropDownItems }}
            placement="bottom"
            arrow={{ pointAtCenter: true }}
          >
            <Avatar
              style={{
                verticalAlign: "middel",
                float: "right",
                marginTop: "13px",
                marginRight: "40px",
              }}
              size="large"
              gap={1}
              icon={<UserOutlined />}
            />
          </Dropdown>
          <h2 style={{ textAlign: "center" }}>RojgarStation</h2>
        </Header>
        <Content style={{ margin: "0 16px" }}>
          <Breadcrumb style={{ margin: "16px 0" }}>
            {location.pathname}
          </Breadcrumb>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
            }}
          >
            <Outlet />
          </div>
        </Content>
        <Footer style={{ textAlign: "center" }}>
          Surya ©2023 Created by Surya Pokhrel
        </Footer>
      </Layout>
    </Layout>
  );
};

export default Typography;
