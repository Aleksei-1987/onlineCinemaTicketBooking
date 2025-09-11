import Stage from "../stage/Stage";
import s from "./Stages.module.css";
import type { StagePropsType } from '../stage/StagePropsType';



const headers: StagePropsType[] = [
  { id: 1, title: "Управление залами",},

  { id: 2, title: "Конфигурация залов",},

  { id: 3, title: "Конфигурация цен", },                
  { id: 4, title: "Сетка сеансов", },    
  { id: 5, title: "Открыть продажи",}
];


const Stages = () => {
  return (
    <main className={s.stages}>
      {headers.map(header => (
        <Stage key={header.id} {...header}/>
      ))}
    </main>
  );
};

export default Stages;