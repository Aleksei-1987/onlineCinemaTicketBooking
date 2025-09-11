import s from "./Button.module.css";
import type { ButtonPropsType } from "./ButtonPropsType";

const Button = ({ title, additionalClasses = [], children }: ButtonPropsType) => {
  const classes = [s.button, ...additionalClasses];
  return <button className={classes.join(" ")}>{title}{children}</button>;
};
export default Button;
