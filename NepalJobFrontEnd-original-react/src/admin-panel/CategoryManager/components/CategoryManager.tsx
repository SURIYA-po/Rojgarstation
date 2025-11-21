import { useState } from "react";
import AddCategory from "./AddCategory";
import { TypeVacancyCategory } from "../../VacancyManager/Types/VacancyTypes";
import EditCategory from "./EditCategory";

const CategoryManager = () => {
  const [category, setCategory] = useState<TypeVacancyCategory | undefined>(
    undefined
  );
  return (
    <>
      <AddCategory data={category} />
      <EditCategory setCategory={setCategory} />
    </>
  );
};
export default CategoryManager;
