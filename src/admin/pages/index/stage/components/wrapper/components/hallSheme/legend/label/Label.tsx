import Input from "./input/Input";
import s from "./Label.module.css";
import type { LegendPropsType } from "../Legend";

const Label = (legendItem: LegendPropsType) => {
  return (
    <label className={s.label}>
      {legendItem.text}
      <Input placeholder={legendItem.placeholder} />
    </label>
  );
};

export default Label;
