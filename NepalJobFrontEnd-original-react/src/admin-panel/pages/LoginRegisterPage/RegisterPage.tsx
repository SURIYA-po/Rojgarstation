import { useNavigate } from "react-router-dom";

import { Button, Card, ConfigProvider, message } from "antd";
import { TypeUserDetail } from "../../CompanyManager/Types/CompanyType";
import { AllUrls } from "../../../utils/MyUrls";
import { registerUserApi } from "../../LoginManager/Api/RegisterUtils/RegisterApi";
import SaveRegister from "../../LoginManager/component/RegisterForm";

const RegisterPage = () => {
  const navigate = useNavigate();
  const onDataReceived = (data: TypeUserDetail) => {
    registerUserApi(data).then((res) => {
      console.log(res.data);
      navigate(`${AllUrls.urlLoginPage}`);
      message.success("Detail Sent For Verfication");
    });
  };
  return (
    <>
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          minHeight: "100vh",
          backgroundColor: "#F3F8FD",
        }}
      >
        <ConfigProvider
          theme={{
            components: {
              Card: {
                headerBg: "#DFDFDF",
                headerFontSize: 20,
                headerFontSizeSM: 20,
                headerHeight: 60,
                headerHeightSM: 60,
              },
            },
          }}
        >
          <Card
            title="User Registration"
            bordered={false}
            style={{
              width: "60%",
              textAlign: "center",
              // textAlign: "center",
              // backgroundColor: "#253241",
            }}
          >
            <SaveRegister
              onRegistrationSave={onDataReceived}
              userBody={undefined}
            />
            <div style={{ textAlign: "center", color: "black" }}>
              OR
              <br></br>
              Already have an account?{" "}
              <Button
                type="link"
                onClick={() => {
                  navigate(`${AllUrls.urlLoginPage}`);
                }}
              >
                Login
              </Button>
            </div>
          </Card>
        </ConfigProvider>
      </div>
    </>
  );
};

export default RegisterPage;
