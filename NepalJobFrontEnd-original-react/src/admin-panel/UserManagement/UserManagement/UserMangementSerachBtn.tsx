import { Button, Input } from "antd";
import { message } from "antd";

import { GrRefresh } from "react-icons/gr";
import { TypeUserDetail } from "../../CompanyManager/Types/CompanyType";
import {
  getAllUserApi,
  getUserDetailByNameApi,
  getUserDetailByPhoneNumberApi,
} from "../../LoginManager/Api/RegisterUtils/RegisterApi";

const { Search } = Input;

type ButtonType = {
  setData: (data: TypeUserDetail[]) => void;
};

const UserDetailSearchBtn = ({ setData }: ButtonType) => {
  // Function to map API response to desired data structure
  const mapData = (res: any): void => {
    console.log("API Response:", res.data);

    // Ensure `res.data` is an array or wrap single object in an array
    const data = Array.isArray(res.data) ? res.data : [res.data];

    // Map data to the required format
    setData(
      data.map((user: TypeUserDetail) => ({
        key: user.id,
        ...user,
      }))
    );
  };

  return (
    <div
      style={{
        background: "#EBE3E3",
        paddingTop: 7,
        paddingBottom: 7,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "55px",
      }}
    >
      <label style={{ marginRight: 5 }}>All</label>
      {/* Refresh Button */}
      <Button
        type="primary"
        style={{ marginRight: 10 }}
        shape="circle"
        icon={<GrRefresh />}
        onClick={() => {
          getAllUserApi()
            .then((res) => {
              mapData(res);
            })
            .catch((error) => {
              console.error("Error fetching all users:", error);
            });
        }}
      />

      {/* Search by Name */}
      <Search
        placeholder="Search By Name"
        onSearch={(name) => {
          getUserDetailByNameApi(name)
            .then((res) => {
              if (!res.data || (Array.isArray(res.data) && res.data.length === 0)) {
                // If the response is empty, don't show anything
                message.error("No users found for the provided name ");
                setData([]); // Optional: Clear existing data in state
                return;
              }
              mapData(res);
            })
            .catch((error) => {
              console.error("Error fetching user by name:", error);
            });
        }}
        enterButton
        style={{ width: "30%", marginRight: 5 }}
      />

      {/* Search by Phone Number */}
      <Search
        placeholder="Search By Phone No"
        onSearch={(phone) => {
          getUserDetailByPhoneNumberApi(phone)
          .then((res) => {
            if (!res.data || (Array.isArray(res.data) && res.data.length === 0)) {
              // If the response is empty, don't show anything
              message.error("No users found for the provided Phone Number ");
              setData([]); // Optional: Clear existing data in state
              return;
            }
            mapData(res);
          })
          .catch((error) => {
            console.error("Error fetching user by Phone:", error);
            });
        }}
        enterButton
        style={{ width: "30%" }}
      />
    </div>
  );
};

export default UserDetailSearchBtn;
