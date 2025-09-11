import Hall from "./hall/Hall";
import type { HallPropsType } from "./hall/HallPropsType";
import s from "./HallList.module.css";

const halls: HallPropsType[] = [
  { id: 1, hall: "Зал 1" },
  { id: 2, hall: "Зал 2" },
];

const HallList = () => {
  return (
    <ul className={s.hallList}>
      {halls.map(hall => (
        <Hall key={hall.id} {...hall} />
      ))}
    </ul>
  );
};

export default HallList;
