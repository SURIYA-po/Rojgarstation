import { apiSaveJobSeeker } from "../../JobSeekerManagement/Apis/ApiJobSeeker";
import { TypeJobSeeker } from "../../JobSeekerManagement/Types/JobSeekerType";
import SaveJobSeeker from "../../JobSeekerManagement/components/SaveJobSeeker";

const SaveJobSeekerPage = () => {
  const onFomSaveClick = (data: TypeJobSeeker) => {
    apiSaveJobSeeker(data).then((res) => {
      console.log(res.data);
    });
  };
  return (
    <>
      <SaveJobSeeker
        result={undefined}
        onFormSave={onFomSaveClick}
      ></SaveJobSeeker>
    </>
  );
};

export default SaveJobSeekerPage;
