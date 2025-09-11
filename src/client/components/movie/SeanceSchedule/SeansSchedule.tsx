import HallSchedule from "../HallSchedule/HallSchedule";
// import type { SeanceSchedulePropsType } from "./SeansSchedulePropsType";

const SeanceSchedule = () => {

  const hallsData = [
    {
      hallNumber: "Зал 1",
      times: ["10:20", "14:10", "18:40", "22:00"],
    },
    {
      hallNumber: "Зал 2",
      times: ["11:15", "14:40", "16:00", "18:30", "21:00", "23:30"],
    },
  ];

  return (
    <>
      {hallsData.map((hall, index) => (
        <HallSchedule key={index} hall={hall} />
      ))}
    </>
  );
};

export default SeanceSchedule;
