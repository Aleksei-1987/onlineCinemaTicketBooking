// import s from "./Nav.module.css";
// import { useState } from "react";

// const daysOfWeek = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

// const createDaysArray = (startDate: Date, count: number) => {
//   const today = new Date();
//   const result = [];
//   for (let i = 0; i < count; i++) {
//     const date = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
//     result.push({
//       number: date.getDate(),
//       weekDay: daysOfWeek[date.getDay()],
//       isToday: date.toISOString().slice(0, 10) === today.toISOString().slice(0, 10),
//     });
//   }
//   return result;
// };

// type DayType = {
//   number: number;
//   weekDay: string;
//   isToday: boolean;
// };

// const Day = ({ day }: {day: DayType}) => {
//   return (
//     <a
//       className={`${s.pageNavDay} ${day.isToday ? s.pageNavDayToday : ''}`}
//       href={`/${day.number}`}
//       aria-current={day.isToday ? "date" : undefined}
//       onClick={(event) => event.preventDefault()}
//     >
//       <span className={s.pageNavDayWeek}>{day.weekDay}</span>
//       <span className={s.pageNavDayNumber}>{day.number}</span>
//     </a>
//   );
// };

// const Nav = () => {
//   const today = new Date();
//   const days = createDaysArray(today, 7); // Генерируем 7 дней начиная с текущего

//   return (
//     <nav className={s.pageNav}>
//       {days.map(day => (
//         <Day key={day.number} day={day} />
//       ))}
//       <a className={`${s.pageNavDay} ${s.pageNavDayNext}`} href="#"></a>
//     </nav>
//   );
// };

// export default Nav;


import { useState } from 'react';
import s from "./Nav.module.css";

const daysOfWeek = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

// Тип данных для дня
type DayType = {
  number: number;
  weekDay: string;
  isToday?: boolean;
};

// Создание массива дней
const createDaysArray = (startDate: Date, count: number) => {
  const result = [];
  for (let i = 0; i < count; i++) {
    const date = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
    result.push({
      number: date.getDate(),
      weekDay: daysOfWeek[date.getDay()],
    });
  }
  return result;
};

// Компонент для обычного дня
const Day = ({ day, selectedDay, handleSelectDay }: { day: DayType, selectedDay: number, handleSelectDay: (num: number) => void}) => {
  return (
    <a
      className={`${s.pageNavDay} ${selectedDay === day.number && s.pageNavDayChosen} ${['Сб', 'Вс'].includes(day.weekDay) && s.pageNavDayWeekend}`}
      href={`#${day.number}`}
      onClick={(e) => {
        e.preventDefault();
        handleSelectDay(day.number);
      }}
    >
      <span className={s.pageNavDayWeek}>{day.weekDay}</span>
      <span className={s.pageNavDayNumber}>{day.number}</span>
    </a>
  );
};

// Компонент для кнопки "Назад"
const PrevDayButton = ({ prevDay, handlePrevDay }: { prevDay: Date, handlePrevDay: () => void }) => {
  return (
    <a
      className={`${s.pageNavDay} ${s.pageNavDayBack}`}
      href="#back"
      onClick={(e) => {
        e.preventDefault();
        handlePrevDay();
      }}
    >
    </a>
  );
};

// Компонент для кнопки "Следующий день"
const NextDayButton = ({ handleNextDay }: { handleNextDay: () => void }) => {
  return (
    <button
      className={`${s.pageNavDay} ${s.pageNavDayNext}`}
      onClick={handleNextDay}
    >
    </button>
  );
};

// Основной компонент навигации
const Nav = () => {
  const today = new Date();
  const [firstDay, setFirstDay] = useState(today); // Дата начала диапазона
  const [selectedDay, setSelectedDay] = useState(firstDay.getDate()); // Выбранный день

  // Формирование массива дней
  const days = createDaysArray(firstDay, 6);

  // Обработчики для кнопки "Следующий день" и "Вернуть назад"
  const handleNextDay = () => {
    const newStartDate = new Date(firstDay.getTime());
    newStartDate.setDate(firstDay.getDate() + 1); // Смещаем диапазон вперед на 1 день
    setFirstDay(newStartDate);
  };

  const handlePrevDay = () => {
    const newStartDate = new Date(firstDay.getTime());
    newStartDate.setDate(firstDay.getDate() - 1); // Возвращаем диапазон назад на 1 день
    setFirstDay(newStartDate);
  };

  return (
    <nav className={s.pageNav}>
      {days.length > 0 &&
        days.slice(1).map((day) => ( // Скрываем первый день, используем остальные
          <Day
            key={day.number}
            day={day}
            selectedDay={selectedDay}
            handleSelectDay={setSelectedDay}
          />
        ))
      }
      
      { /* Проверяем, существует ли необходимость показывать кнопку "назад" */
        firstDay !== today && (
          <PrevDayButton prevDay={firstDay} handlePrevDay={handlePrevDay} />
        )}
        
      <NextDayButton handleNextDay={handleNextDay} />
    </nav>
  );
};

export default Nav;