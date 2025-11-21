import { useEffect, useState } from "react";
import "./VacancySave.css";
import type { SelectProps } from "antd";
import {
  Form,
  Input,
  Row,
  Col,
  Radio,
  message,
  Select,
} from "antd";
import {
  JobNature,
  TypeVacancy,
  TypeVacancyCategory,
} from "../../Types/VacancyTypes";
import FormItemDate from "../../../AllCommonComponent/FormItemDate";
import { SubmitBtn } from "../../../AllCommonComponent/SubmitBtn";
import { getAllVacancyCategory } from "../../APis/VacancyCategory";
import FormItem from "../../../AllCommonComponent/FormItem";
import { getAllCompanyDetail } from "../../../CompanyManager/APIs/ApiCompanyDetail";
import { TypeCompanyDetail } from "../../../CompanyManager/Types/CompanyType";

type manageData = {
  result: TypeVacancy | undefined;
  onFormSave: (fromData: TypeVacancy) => void;
};
const JobNatureItems = [
  { label: "Part Time", value: JobNature.HALF_TIME },
  { label: "Full Time", value: JobNature.FULL_TIME },
];

const SaveVacancy = ({ result, onFormSave }: manageData) => {
  const [jobNatureValue, setJobNatureValue] = useState<JobNature>(
    JobNature.HALF_TIME
  );

  const [vacancyCategoryList, setVacancyCategoryList] = useState<SelectProps["options"]>([]);
  const [companyList, setCompanyList] = useState<SelectProps["options"]>([]);

  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeCompany, setActiveCompany] = useState<string| null>(null);

  const [form] = Form.useForm();

  useEffect(() => {
    getAllVacancyCategory().then((res) => {
      const items: SelectProps["options"] = res.data.map(
        (category: TypeVacancyCategory) => ({
          value: category.id.toString(), // Use `value` instead of `key`.
          label: category.name,
        })
      );
      setVacancyCategoryList(items);
    });

    getAllCompanyDetail().then((res) => {
      const items: SelectProps["options"] = res.data.map(
        (company: TypeCompanyDetail) => ({
          value: company.id?.toString() || "0", // Ensure value is a string.
          label: company.companyName,
        })
      );
      setCompanyList(items);
    });

    if (result != undefined) {
      const { dateLine, ...fieldsValueWithoutDateLine } = result;
      form.setFieldsValue(fieldsValueWithoutDateLine);
      setActiveCategory(result?.vacancyCategory?.id?.toString() || null);
      setActiveCompany(result?.companyDetail?.id?.toString() || null);
    }

    
  }, [result]);


  const onFinish = (w: TypeVacancy) => {
    if (activeCompany == "0") {
      message.error("Choose Company");
      return;
    }
    if (activeCategory == "0") {
      message.error("Choose Category");
      return;
    }
    const copmanyDetailT: TypeCompanyDetail = { id: Number(activeCompany) };
    const vacancyCategoryT: TypeVacancyCategory = {
      id: Number(activeCategory),
    };

    const abc: TypeVacancy = {
      ...w,
      companyDetail: copmanyDetailT,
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
          <FormItemDate name={"dateLine"} label="Vacancy Date Line" />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"amountToBePaid"} label="Receiving Amount" />
        </Col>
      </Row>

      {/* 
      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <Form.Item
            label="Choose Category"
            rules={[
              {
                required: true,
                message: "Please Choose Category",
              },
            ]}
            name={"subCategoryId"}
          >
            <Cascader
              options={tourCategory.data ?? []}
              expandTrigger="hover"
              // displayRender={displayRender}
              // onChange={onChange}
            />
          </Form.Item>
        </Col>
        {/* <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name="hint" label="Hint" />
          </Col>  </Row> */}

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
          <Form.Item label="Category" required>
            <Select
              showSearch
              placeholder="Select Category"
              value={activeCategory}
              onChange={(value) => setActiveCategory(value)}
              options={vacancyCategoryList}
              filterOption={(input, option) => {
                // Check if label exists and is a string
                return typeof option?.label === "string" 
                  ? option.label.toLowerCase().includes(input.toLowerCase()) 
                  : false;
              }}
            />
          </Form.Item>
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <Form.Item label="Company" required>
            <Select
              showSearch
              placeholder="Select Company"
              value={activeCompany}
              onChange={(value) => setActiveCompany(value)}
              options={companyList}
              
    filterOption={(input, option) => {
      // Check if label exists and is a string
      return typeof option?.label === "string" 
        ? option.label.toLowerCase().includes(input.toLowerCase()) 
        : false;
    }}
            />
          </Form.Item>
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

export default SaveVacancy;
