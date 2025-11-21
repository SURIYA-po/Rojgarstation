import { Button, Card, ConfigProvider } from "antd";
import LoginForm from "../../LoginManager/component/LoginForm";
import { AllUrls } from "../../../utils/MyUrls";
import { useNavigate } from "react-router";

const LoginPage = () => {
  const navigate = useNavigate();
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#EAF2FC",
      }}
    >
      <ConfigProvider
        theme={{
          components: {
            Card: {
              headerBg: "#005CB3",
              headerFontSize: 20,
              headerFontSizeSM: 20,
              headerHeight: 60,
              headerHeightSM: 60,
            },
          },
        }}
      >
        <Card
          title="Login"
          bordered={false}
          style={{
            width: "30%",
            height: "75vh",
            color: "white",
          }}
        >
          <LoginForm />
          <div style={{ textAlign: "center", color: "black" }}>
            OR
            <br></br>
            <Button
              type="link"
              onClick={() => {
                navigate(`${AllUrls.urlUserRegister}`);
              }}
            >
              Register Now
            </Button>
          </div>
        </Card>
      </ConfigProvider>
    </div>
  );
};
export default LoginPage;
