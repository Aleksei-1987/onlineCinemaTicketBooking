import s from "./Chair.module.css";
import type { StatusChairPorpsType } from "../../ChairGroop/ChairGroop";

const Chair = (props: StatusChairPorpsType) => {
  return (
    <>
      <span className={`${s.chair} ${s[props.status]}`}></span>
      {props.label}
    </>
  );
};

export default Chair;
