import type { RowPropsType } from "../../../../../../hallСonfiguration/HallConfiguration";
import type { StatusChairPorpsType } from "../../../../ChairGroop/ChairGroop";
import Chair from "../../../../legend/Chair/Chair";
import s from "./Row.module.css";

const Row = (props: StatusChairPorpsType) => {
  return (
    <div className={s.row}>
      <Chair id={props.id} status={props.status} />
    </div>
  );
};

export default Row;
