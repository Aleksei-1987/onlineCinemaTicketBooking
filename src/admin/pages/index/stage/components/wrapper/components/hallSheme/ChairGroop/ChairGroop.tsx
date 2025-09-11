import s from "./ChairGroop.module.css";
import Chair from "../legend/Chair/Chair";
import Hint from "../legend/hint/Hint";

export type StatusChairPorpsType = {
  id: number;
  label?: string;
  status: string;
};

const chairsStatus: StatusChairPorpsType[] = [
  { id: 1, label: "— обычные кресла", status: "chairStandart" },
  { id: 2, label: "— VIP кресла", status: "chairVip" },
  { id: 3, label: "— заблокированные (нет кресла)", status: "chairDisabled" },
];

const ChairGroop = () => {
  return (
    
      <div className={s.legend}>
      {chairsStatus.map((status) => (
        <Chair id={status.id} label={status.label} status={status.status} />
      ))}
      <Hint />
    </div>
  );
};

export default ChairGroop;
