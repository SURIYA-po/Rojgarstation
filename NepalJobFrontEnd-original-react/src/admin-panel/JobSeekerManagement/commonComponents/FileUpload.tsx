import { useEffect, useState } from "react";
import { UploadOutlined, DeleteOutlined } from "@ant-design/icons";
import { message, Upload, Button, Popconfirm } from "antd";
import type { UploadChangeParam } from "antd/es/upload";
import type { RcFile, UploadFile, UploadProps } from "antd/es/upload/interface";
// import { saveImageurl, getPdfUrl } from "../../../utils/Constants";

import { saveImageurl, getPdfUrl } from "../../../utils/Constants";

type filenameT = { filename?: string; setCVName: (filename: string | undefined) => void };

const CVUpload = ({ filename = "null", setCVName }: filenameT) => {
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  useEffect(() => {
    // Load the initial CV file if provided
    if (filename !== "null") {
      const url = `${getPdfUrl}${filename}`;
      setFileUrl(url);
      setCVName(filename); // Set the initial file name from the database
    }
  }, [filename, setCVName]);

  const handleChange: UploadProps["onChange"] = (
    info: UploadChangeParam<UploadFile>
  ) => {
    if (info.file.status === "done") {
      const uploadedFileUrl = info.file.response.data;
      setFileUrl(uploadedFileUrl);
      setCVName(uploadedFileUrl); // Set the new uploaded file name
      message.success(`${info.file.name} uploaded successfully.`);
    } else if (info.file.status === "error") {
      message.error(`${info.file.name} upload failed.`);
    }
  };

  const beforeUpload = (file: RcFile) => {
    const isPdf = file.type === "application/pdf";
    if (!isPdf) {
      message.error("You can only upload PDF files!");
    }
    return isPdf;
  };

  const handleRemove = ():void => {
    setFileUrl(null);
    setCVName(undefined); // Update parent component state
    message.success("CV removed successfully.");
  };

  return (
    <div style={{ textAlign: "center" }}>
      {fileUrl ? (
        <div style={{ marginBottom: 16 }}>
          <p>
            Current CV:{" "}
            <a href={fileUrl} target="_blank" rel="noopener noreferrer">
              {filename}
            </a>{" "}
            <Popconfirm
              title="Are you sure you want to remove this CV?"
              onConfirm={handleRemove}
              okText="Yes"
              cancelText="No"
            >
              <Button danger size="small" icon={<DeleteOutlined />}>
                Remove
              </Button>
            </Popconfirm>
          </p>
        </div>
      ) : (
        <Upload
          name="file"
          showUploadList={false}
          action={saveImageurl}
          beforeUpload={beforeUpload}
          onChange={handleChange}
        >
          <Button icon={<UploadOutlined />}>Upload CV (PDF only)</Button>
        </Upload>
      )}
    </div>
  );
};

export default CVUpload;
