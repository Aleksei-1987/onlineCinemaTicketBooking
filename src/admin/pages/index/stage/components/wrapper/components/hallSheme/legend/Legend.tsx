import React from "react";
import Label from "./label/Label";
import Multiplier from "./multiplier/Multiplier";
import s from "./Legend.module.css";

export type LegendPropsType = {
  id?: number;
  text?: string;
  placeholder: string;
};

const legends: LegendPropsType[] = [
  { id: 1, text: "Рядов, шт", placeholder: "10" },
  { id: 2, text: "Мест, шт", placeholder: "8" },
];

const Legend = () => {
  return (
    <>
      <div className={s.legend}>
        {legends.map((legendItem, index) => (
          <React.Fragment key={legendItem.id}>
            <Label
              text={legendItem.text}
              placeholder={legendItem.placeholder}
            />
            {index !== legends.length - 1 && <Multiplier />}
          </React.Fragment>
        ))}
      </div>
    </>
  );
};

export default Legend;
