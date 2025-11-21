import { SubmitBtn } from "../../AllCommonComponent/SubmitBtn";
import { Col, Form, Row } from "antd";
import ImageUpload from "../../CompanyManager/ImageUpload";
import { TypeVacancyCategory } from "../../VacancyManager/Types/VacancyTypes";
import { useEffect, useState } from "react";
import {
  editVacancyCategory,
  saveVacancyCategory,
} from "../../VacancyManager/APis/VacancyCategory";
import FormItem from "../../AllCommonComponent/FormItem";

type categoryType = { data: TypeVacancyCategory | undefined };
const AddCategory = ({ data }: categoryType) => {
  const [image1S, setImage1] = useState<string>("null");
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(data);
  }, [data]);

  const onFinish = (w: TypeVacancyCategory) => {
    if (data != undefined) {
      const abc: TypeVacancyCategory = {
        ...w,
        icon: image1S,
        id: data.id,
      };
      editVacancyCategory(abc).then(() => {
        data = undefined;
        form.resetFields;
      });
    } else {
      const abc: TypeVacancyCategory = {
        ...w,
        icon: image1S,
      };
      saveVacancyCategory(abc).then(() => {
        form.resetFields;
      });
    }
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
          <FormItem name={"name"} label={"Category"} />
        </Col>
      </Row>
      <SubmitBtn />
    </Form>
  );
};

export default AddCategory;
