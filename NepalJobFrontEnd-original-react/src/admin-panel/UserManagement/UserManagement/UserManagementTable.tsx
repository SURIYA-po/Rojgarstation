import { useEffect, useState } from "react";
import { Button, Popover, Space, Table } from "antd";
import type { TableProps } from "antd";

import UserViewDetailModal from "./UserViewDetailModal";
import UserManagementSearchBtn from "./UserMangementSerachBtn";

import UserRoleDropdown from "./UserRoleDropdown";
import ChangePasswrodButton from "./ChangePasswordPopOver";
import {
  UserTypeWithKey,
  defaultUser,
} from "../../LoginManager/Api/RegisterUtils/RegisterBody";
import { TypeUserDetail } from "../../CompanyManager/Types/CompanyType";
import { getAllUserApi } from "../../LoginManager/Api/RegisterUtils/RegisterApi";
import {
  mapTypeUserDetailToTypeUserDetailWithKey,
  mapTypeUserDetailWithKeyToTypeUserDetail,
} from "../../LoginManager/Api/RegisterUtils/RegisterMapper";
import UserApproveDropdown from "./UserApproveDropdown";

const UserManagementTable = () => {
  const [userData, setUserData] = useState<UserTypeWithKey[]>([]);
  const [tableRefresh, setTableRefresh] = useState<string>();
  const [userViewDetailModal, setUserViewDetailModal] =
    useState<boolean>(false);
  const [userViewDetailSingle, setUserViewDetailSingle] =
    useState<TypeUserDetail>(defaultUser);

  // Load all users when the component mounts or when tableRefresh changes
  useEffect(() => {
    getAllUserApi().then((res) => {
      const userTypeWithData: TypeUserDetail[] = res.data;
      setUserData(
        userTypeWithData.map((user) =>
          mapTypeUserDetailToTypeUserDetailWithKey(user)
        )
      );
    });
  }, [tableRefresh]);

  const columns: TableProps<UserTypeWithKey>["columns"] = [
    {
      title: "Name",
      dataIndex: "fullName",
      key: "fullName",
      render: (text) => <a>{text}</a>,
    },
    {
      title: "Phone No.",
      dataIndex: "phoneNo",
      key: "phoneNo",
    },
    {
      title: "User Status",
      dataIndex: "userStatus",
      key: "userStatus",
    },
    {
      title: "User Role",
      dataIndex: "personRole",
      key: "personRole",
    },
    {
      title: "Change Status",
      dataIndex: "changeStatus",
      key: "changeStatus",
      render: (_, record) => (
        <UserApproveDropdown
          userId={record.id}
          tableRefresh={setTableRefresh}
        />
      ),
    },
    {
      title: "Change Role",
      dataIndex: "changeRole",
      key: "changeRole",
      render: (_, record) => (
        <UserRoleDropdown userId={record.id} tableRefresh={setTableRefresh} />
      ),
    },

    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            onClick={() => {
              setUserViewDetailSingle(
                mapTypeUserDetailWithKeyToTypeUserDetail(record)
              );
              setUserViewDetailModal(true);
            }}
          >
            View Detail
          </Button>

          <Popover
            content={<ChangePasswrodButton id={record.id} />}
            title="Change Password"
            trigger="click"
          >
            <Button type="link">Change Password</Button>
          </Popover>
        </Space>
      ),
    },
  ];

  return (
    <div>
      {/* Pass setUserData to the search button */}
      <UserManagementSearchBtn setData={(data: TypeUserDetail[]) => {
        setUserData(
          data.map((user) =>
            mapTypeUserDetailToTypeUserDetailWithKey(user)
          )
        );
      }} />
      <Table columns={columns} dataSource={userData} />
      <UserViewDetailModal
        modelOpen={userViewDetailModal}
        setModelOpen={setUserViewDetailModal}
        userData={userViewDetailSingle}
      />
    </div>
  );
};

export default UserManagementTable;
