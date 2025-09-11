import Button from "../../../../../../../components/button/Button";
import Hallbox from "../components/hallbox/Hallbox";
import Legend from "../components/hallSheme/legend/Legend";
import StageParagraph from "../components/stageParagraph/StageParagraph";
import s from "./HallConfiguration.module.css";
import ChairGroop from "../components/hallSheme/ChairGroop/ChairGroop";
import Hall from "../components/hallSheme/hall/Hall";

export type RowPropsType = {
  value: string
}


const HallConfiguration = () => {
  
  return (
    <div className={s.wrapper}>
      <StageParagraph id={2} />
      <Hallbox />
      <StageParagraph id={3} />
      <Legend />
      <StageParagraph id={4} />
      <ChairGroop />
      <Hall />

      <Button title="Создать зал" additionalClasses={[s.button]} />
    </div>
  );
};

export default HallConfiguration;
