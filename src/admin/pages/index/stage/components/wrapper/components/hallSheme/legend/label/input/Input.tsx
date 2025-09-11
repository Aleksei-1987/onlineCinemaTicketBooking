import s from "./Input.module.css";
import type { LegendPropsType } from '../../Legend'


const Input = (placeholder: LegendPropsType) => {
  return <input type="text" className={s.input} placeholder={placeholder.placeholder} />;
};

export default Input;
