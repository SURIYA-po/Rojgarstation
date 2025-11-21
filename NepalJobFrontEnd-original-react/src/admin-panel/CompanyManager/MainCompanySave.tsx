import { useEffect, useState } from "react";
import "./MainCompanySave.css";
import { Form, Input, Row, Col, message } from "antd";
import FormItem from "../AllCommonComponent/FormItem";
import ImageUpload from "./ImageUpload";
import { SubmitBtn } from "../AllCommonComponent/SubmitBtn";
import { TypeCompanyDetail, TypeUserDetail } from "./Types/CompanyType";

type manageData = {
  result: TypeCompanyDetail | undefined;
  onFormSave: (fromData: TypeCompanyDetail) => void;
  isFullDetail?: false | boolean;
};

const MainCompanySave = ({ result, onFormSave }: manageData) => {
  const [image1S, setImage1] = useState<string>();
  const [image2S, setImage2] = useState<string>();
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(result);
    setImage1(result === undefined ? "null" : result.filename);
    setImage2(
      result === undefined
        ? "null"
        : result.userDetail != undefined
        ? result.userDetail.filename
        : "null"
    );
  }, [result]);

  const onFinish = (w: TypeCompanyDetail) => {
    if (image1S === undefined) {
      message.error("Please upload Image1");
      return;
    }
    if (image2S === undefined) {
      message.error("Please upload Image2");
      return;
    }
    const userDetail: TypeUserDetail = { id: 0, filename: image2S };
    const abc: TypeCompanyDetail = {
      ...w,
      filename: image1S,
      userDetail: userDetail,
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
      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24} push={9}>
          <ImageUpload filename={image1S} imageName={setImage1} />
        </Col>
       
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"companyName"} label={"Company Name"} />
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"companyAddress"} label="Company Address" />
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"companyEmail"} label="Company Email" />
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"phoneNo"} label="Phone No." />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <Form.Item
            name="password"
            label="Password"
            rules={[
              {
                required: true,
                message: "Please input your password!",
              },
            ]}
            hasFeedback
          >
            <Input.Password />
          </Form.Item>
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <Form.Item
            name="confirm"
            label="Confirm Password"
            dependencies={["password"]}
            hasFeedback
            rules={[
              {
                required: true,
                message: "Please confirm your password!",
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("The new password that you entered do not match!")
                  );
                },
              }),
            ]}
          >
            <Input.Password />
          </Form.Item>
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
            label="About Company"
            name={"companyDescription"}
            rules={[
              {
                required: true,
                message: "!Required",
              },
            ]}
          >
            <Input.TextArea rows={6} />
          </Form.Item>
          <SubmitBtn />
        </Col>
      </Row>
    </Form>
  );
};

export default MainCompanySave;
