import { useEffect, useState } from "react";
import "./SaveJobSeeker.css";
import { Form, Input, Row, Col, message } from "antd";
import { TypeJobSeeker } from "../Types/JobSeekerType";
import ImageUpload from "../../CompanyManager/ImageUpload";
import { SubmitBtn } from "../../AllCommonComponent/SubmitBtn";
import FileUpload from "../commonComponents/FileUpload";
import FormItem from "../../AllCommonComponent/FormItem";

type manageData = {
  result: TypeJobSeeker | undefined;
  onFormSave: (fromData: TypeJobSeeker) => void;
  isFullDetail?: false | boolean;
};

const SaveJobSeeker = ({ result, onFormSave }: manageData) => {
  const [image1S, setImage1] = useState<string>();
  const [image2S, setImage2] = useState<string>();
  const [cvFile, setCvFile] = useState<string >();

  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(result);
    setImage1(result === undefined ? "null" : result.agreementFile);
    setImage2(result === undefined ? "null" : result.citizenship);
    setCvFile(result=== undefined ? 'null': result.cvFile);
  }, [result]);

  const onFinish = (w: TypeJobSeeker) => {
    if (image1S === undefined) {
      message.error("Please upload Agreement File");
      return;
    }
    if (image2S === undefined) {
      message.error("Please upload Citizenship");
      return;
    }
    if (cvFile === undefined) {
      message.error("Please upload CV");
      return;
    }
    const abc: TypeJobSeeker = {
      ...w,
      agreementFile: image1S,
      citizenship: image2S,
      cvFile: cvFile,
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
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          {/* <ImageUpload /> */}
          <ImageUpload filename={image2S} imageName={setImage2} />
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"name"} label={"Full Name"} />
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"address"} label="Address" />
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"phoneNo"} label="Phone No." />
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"email"} label="email" />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FormItem name={"jobType"} label="Job Type" />
        </Col>
        <Col span={12} md={12} lg={12} sm={24} xs={24}>
          <FileUpload filename={cvFile}  setCVName={setCvFile} />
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
            label="Cover Letter"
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
          <SubmitBtn />
        </Col>
      </Row>
    </Form>
  );
};

export default SaveJobSeeker;
