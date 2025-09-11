import Row from "./row/Row";
import s from './HallWrapper.module.css'
import type { StatusChairPorpsType } from "../../../ChairGroop/ChairGroop";

const HallWrapper = (props: StatusChairPorpsType ) => {
  return (
    <div className={s.hallWrapper}>
      <Row />
    </div>
  );
};

export default HallWrapper;
