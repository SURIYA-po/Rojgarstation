import { useEffect, useState } from "react";
import "./VacancySave.css";
import type { MenuProps } from "antd";
import {
  Form,
  Input,
  Row,
  Col,
  Radio,
  Dropdown,
  Space,
  Typography,
  message,
} from "antd";
import {
  JobNature,
  TypeVacancy,
  TypeVacancyCategory,
  VacancyCategoryExample,
} from "../../../../admin-panel/VacancyManager/Types/VacancyTypes";
import { getAllVacancyCategory } from "../../../../admin-panel/VacancyManager/APis/VacancyCategory";
import FormItem from "../../../../admin-panel/AllCommonComponent/FormItem";
import FormItemDate from "../../../../admin-panel/AllCommonComponent/FormItemDate";
import { DownOutlined } from "@ant-design/icons";
import { SubmitBtn } from "../../../../admin-panel/AllCommonComponent/SubmitBtn";

type manageData = {
  result: TypeVacancy | undefined;
  onFormSave: (fromData: TypeVacancy) => void;
};
const JobNatureItems = [
  { label: "Part Time", value: JobNature.HALF_TIME },
  { label: "Full Time", value: JobNature.FULL_TIME },
];

const SaveVacancyCompany = ({ result, onFormSave }: manageData) => {
  const [jobNatureValue, setJobNatureValue] = useState<JobNature>(
    JobNature.HALF_TIME
  );

  const [vacancyCategoryList, setVacancyCategoryList] = useState<
    MenuProps["items"]
  >(VacancyCategoryExample);

  const [activeCategory, setActiveCategory] = useState<string>("0");

  const [form] = Form.useForm();

  useEffect(() => {
    getAllVacancyCategory().then((res) => {
      const items: MenuProps["items"] = res.data.map(
        (category: TypeVacancyCategory) => ({
          key: category.id.toString(),
          label: category.name,
        })
      );
      setVacancyCategoryList(items);
    });

    form.setFieldsValue(result);
    setActiveCategory(
      result?.vacancyCategory?.id != undefined
        ? result.vacancyCategory.id.toString()
        : "0"
    );
  }, [result]);

  const onFinish = (w: TypeVacancy) => {
    if (activeCategory == "0") {
      message.error("Choose Category");
      return;
    }
    const vacancyCategoryT: TypeVacancyCategory = {
      id: Number(activeCategory),
    };

    const abc: TypeVacancy = {
      ...w,
      vacancyCategory: vacancyCategoryT,
      // subCategoryId: Array.isArray(w.subCategoryId)
      //   ? w.subCategoryId[1]
      //   : w.subCategoryId,
    };

    onFormSave(abc);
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
      {/* <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24} push={9}>
          <ImageUpload filename={image1S} imageName={setImage1} />
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <ImageUpload filename={image2S} imageName={setImage2} />
        </Col>
      </Row> */}

      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"name"} label={"Title"} />
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"address"} label="Address" />
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"time"} label="Office Hour" />
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"vacancyNo"} label="Employee Required" />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"salary"} label="Salary" />
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItemDate name={"dateline"} label="Vacancy Date Line" />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={12} md={16} lg={16} sm={24} xs={24}>
          <Form.Item
            label="Job Description"
            name={"jobDescription"}
            rules={[
              {
                required: true,
                message: "!Required",
              },
            ]}
          >
            <Input.TextArea rows={6} />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12} md={16} lg={16} sm={24} xs={24}>
          <Form.Item
            label="Job Requirement"
            name={"requirements"}
            rules={[
              {
                required: true,
                message: "!Required",
              },
            ]}
          >
            <Input.TextArea rows={6} />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12} md={16} lg={16} sm={24} xs={24}>
          <Form.Item
            label="Qualification"
            name={"qualification"}
            rules={[
              {
                required: true,
                message: "!Required",
              },
            ]}
          >
            <Input.TextArea rows={6} />
          </Form.Item>
        </Col>
      </Row>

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
                Category
                <DownOutlined />
              </Space>
            </Typography.Link>
          </Dropdown>
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <Form.Item
            label="Job Type"
            name={"jobNature"}
            rules={[
              {
                required: true,
                message: "Plese Select Job nature",
              },
            ]}
          >
            <Radio.Group
              name="jobNature"
              options={JobNatureItems}
              defaultValue={JobNature.HALF_TIME}
              onChange={({ target: { value } }) => {
                setJobNatureValue(value);
              }}
              value={jobNatureValue}
              optionType="button"
              buttonStyle="solid"
            />
          </Form.Item>
        </Col>
      </Row>
      <SubmitBtn />
    </Form>
  );
};

export default SaveVacancyCompany;
