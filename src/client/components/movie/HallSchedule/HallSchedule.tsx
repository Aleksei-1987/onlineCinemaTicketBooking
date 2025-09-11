import { Link } from "react-router-dom";
import type { HallSchedulePropsType } from "./HallSchedulePropsType";
import s from "./HallSchedule.module.css";
import Button from "../../../../components/button/Button";

const HallSchedule = ({ hall }: HallSchedulePropsType) => {
  return (
    <div className={s.movieSeancesHall}>
      <h3 className={s.movieSeancesHallTitle}>{hall.hallNumber}</h3>
      <ul className={s.movieSeancesList}>
        {hall.times.map((time, idx) => (
          <li key={idx} className={s.movieSeancesTimeBlock}>
            <Button >
              <Link to="/hall" className={s.movieSeancesTime}>{time}</Link>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HallSchedule;

