import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { TypeJobSeeker } from "../../JobSeekerManagement/Types/JobSeekerType";
import {
  apiSaveJobSeeker,
  getByJobSeekerId,
} from "../../JobSeekerManagement/Apis/ApiJobSeeker";
import SaveJobSeeker from "../../JobSeekerManagement/components/SaveJobSeeker";

const EditJObSeekerPage = () => {
  const { id } = useParams();
  const [result, setResult] = useState<TypeJobSeeker>();
  useEffect(() => {
    getByJobSeekerId(id === undefined ? "0" : id).then((res) => {
      const vacancyDetail: TypeJobSeeker = res.data[0];
      setResult(vacancyDetail);
    });
  }, []);
  const onDataReceived = (data: TypeJobSeeker) => {
    apiSaveJobSeeker({ ...data, id: Number(id) }).then((res) => {
      const vacancyDetail: TypeJobSeeker = res.data;
      setResult(vacancyDetail);
    });
  };

  return (
    <>
      <SaveJobSeeker result={result} onFormSave={onDataReceived} />;
    </>
  );
};
export default EditJObSeekerPage;
