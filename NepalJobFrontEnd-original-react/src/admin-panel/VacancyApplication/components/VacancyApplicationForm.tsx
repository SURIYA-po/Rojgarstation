import { useEffect, useState } from "react";
import "./VacancyApplicationForm.css";
import {
  Form,
  Input,
  Row,
  Col,
  message,
  Dropdown,
  Typography,
  Space,
  MenuProps,
} from "antd";
import { SubmitBtn } from "../../AllCommonComponent/SubmitBtn";
import { TypeJobSeeker } from "../../JobSeekerManagement/Types/JobSeekerType";
import { TypeJobApplication } from "../Types/VacancyApplicationType";
import FileUpload from "../../JobSeekerManagement/commonComponents/FileUpload";
import { DownOutlined } from "@ant-design/icons";
import { getVacancyByStatus } from "../../VacancyManager/APis/VacancyApi";
import {
  TypeVacancy,
  VacancyStatus,
} from "../../VacancyManager/Types/VacancyTypes";
import { saveJobApplicationApi } from "../Apis/VacancyApplicationApis";

type manageData = {
  result: TypeJobSeeker | undefined;
};

const VacancyApplicationForm = ({ result }: manageData) => {
  const [cvFile, setCvFile] = useState<string>();
  const [activeCategory, setActiveCategory] = useState<string>("0");
  const [vacancyCategoryList, setVacancyCategoryList] =
    useState<MenuProps["items"]>();
  const [form] = Form.useForm();
  useEffect(() => {
    getVacancyByStatus(VacancyStatus.ACTIVE).then((res) => {
      const items: MenuProps["items"] = res.data.map(
        (category: TypeVacancy) => ({
          key: category.id.toString(),
          label: category.name,
        })
      );
      setVacancyCategoryList(items);
    });
  }, [result]);

  const onFinish = (w: TypeJobApplication) => {
    if (activeCategory == "0") {
      message.error("Choose Vacancy");
      return;
    }
    const abc: TypeJobApplication = {
      ...w,
      id: 0,
      jobSeekerId: result?.id,
      vacancyId: Number(activeCategory),
      cv: cvFile,
    };
    // console.log(abc);
    saveJobApplicationApi(abc).then(() => {});
  };

  return (
    <Form
      form={form}
      labelCol={{ span: 14 }}
      wrapperCol={{ span: 30 }}
      layout="vertical"
      size="large"
      style={{ width: "100%" }}
      onFinish={onFinish}
    >
      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FileUpload setFilename={setCvFile} />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={12} md={16} lg={16} sm={24} xs={24}>
          <Form.Item
            label="Cover Letter"
            name={"jobDescription"}
            rules={[
              {
                required: false,
                message: "!Required",
              },
            ]}
          >
            <Input.TextArea rows={6} />
          </Form.Item>
          <Row gutter={[16, 16]}>
            <Col span={12} md={12} lg={12} sm={24} xs={24}>
              <Dropdown
                menu={{
                  items: vacancyCategoryList,
                  selectable: true,
                  defaultSelectedKeys: [activeCategory],
                  onSelect: (e) => {
                    setActiveCategory(e.key);
                  },
                }}
              >
                <Typography.Link>
                  <Space>
                    Vacancies
                    <DownOutlined />
                  </Space>
                </Typography.Link>
              </Dropdown>
            </Col>
          </Row>
          <SubmitBtn />
        </Col>
      </Row>
    </Form>
  );
};

export default VacancyApplicationForm;
