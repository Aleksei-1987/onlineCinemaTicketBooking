import Button from "../../../../../../components/button/Button";

import HallList from "./components/hallList/HallList";

import StageParagraph from "./components/stageParagraph/StageParagraph";
import s from "./HallManagament.module.css";

const HallManagament = () => {
  return (
    <div className={s.wrapper}>
      <StageParagraph id={1} />
      <HallList />
      <Button title="Создать зал" additionalClasses={[s.button]} />
    </div>
  );
};

export default HallManagament;
